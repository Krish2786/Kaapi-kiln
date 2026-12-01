'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  type Dispatch,
  type ReactNode,
} from 'react';

export type GrindSize =
  | 'whole-bean'
  | 'south-indian-filter'
  | 'french-press'
  | 'espresso';

export type BagSize = '250g' | '500g' | '1kg';

export type SubscriptionCadence =
  | 'every-2-weeks'
  | 'every-4-weeks'
  | 'every-6-weeks';

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  quantity: number;
  grindSize: GrindSize;
  bagSize: BagSize;
  isSubscription: boolean;
  subscriptionCadence?: SubscriptionCadence;
  imageSrc: string;
}

export interface CartState {
  items: CartItem[];
  isOpen: boolean;
}

export type AddCartItemPayload = Omit<CartItem, 'quantity'> & {
  quantity?: number;
};

export type CartAction =
  | { type: 'ADD_ITEM'; payload: AddCartItemPayload }
  | {
      type: 'REMOVE_ITEM';
      payload: {
        productId: string;
        grindSize: string;
        bagSize: string;
        isSubscription?: boolean;
      };
    }
  | {
      type: 'UPDATE_QUANTITY';
      payload: {
        productId: string;
        grindSize: string;
        bagSize: string;
        quantity: number;
        isSubscription?: boolean;
      };
    }
  | { type: 'TOGGLE_CART'; payload?: boolean }
  | { type: 'CLEAR_CART' };

export const SUBSCRIPTION_DISCOUNT_RATE = 0.15;
export const FREE_SHIPPING_THRESHOLD = 799;

const initialState: CartState = {
  items: [],
  isOpen: false,
};

const roundCurrency = (value: number): number =>
  Math.round((value + Number.EPSILON) * 100) / 100;

const matchesItemVariant = (
  item: CartItem,
  productId: string,
  grindSize: string,
  bagSize: string,
  isSubscription?: boolean
): boolean => {
  if (
    item.productId !== productId ||
    item.grindSize !== grindSize ||
    item.bagSize !== bagSize
  ) {
    return false;
  }

  if (typeof isSubscription === 'boolean') {
    return item.isSubscription === isSubscription;
  }

  return true;
};

export function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { payload } = action;
      const incrementBy =
        typeof payload.quantity === 'number' && payload.quantity > 0
          ? Math.floor(payload.quantity)
          : 1;

      const existingIndex = state.items.findIndex(
        (item) =>
          item.productId === payload.productId &&
          item.grindSize === payload.grindSize &&
          item.bagSize === payload.bagSize &&
          item.isSubscription === payload.isSubscription
      );

      if (existingIndex !== -1) {
        const updatedItems = state.items.map((item, index) => {
          if (index !== existingIndex) {
            return item;
          }
          return {
            ...item,
            quantity: item.quantity + incrementBy,
            subscriptionCadence:
              payload.subscriptionCadence ?? item.subscriptionCadence,
          };
        });

        return {
          ...state,
          items: updatedItems,
        };
      }

      const newItem: CartItem = {
        productId: payload.productId,
        name: payload.name,
        price: payload.price,
        quantity: incrementBy,
        grindSize: payload.grindSize,
        bagSize: payload.bagSize,
        isSubscription: payload.isSubscription,
        ...(payload.subscriptionCadence !== undefined
          ? { subscriptionCadence: payload.subscriptionCadence }
          : {}),
        imageSrc: payload.imageSrc,
      };

      return {
        ...state,
        items: [...state.items, newItem],
      };
    }

    case 'REMOVE_ITEM': {
      const { productId, grindSize, bagSize, isSubscription } = action.payload;
      return {
        ...state,
        items: state.items.filter(
          (item) =>
            !matchesItemVariant(
              item,
              productId,
              grindSize,
              bagSize,
              isSubscription
            )
        ),
      };
    }

    case 'UPDATE_QUANTITY': {
      const { productId, grindSize, bagSize, quantity, isSubscription } =
        action.payload;
      const normalizedQuantity = Math.floor(quantity);

      if (normalizedQuantity <= 0) {
        return {
          ...state,
          items: state.items.filter(
            (item) =>
              !matchesItemVariant(
                item,
                productId,
                grindSize,
                bagSize,
                isSubscription
              )
          ),
        };
      }

      return {
        ...state,
        items: state.items.map((item) =>
          matchesItemVariant(
            item,
            productId,
            grindSize,
            bagSize,
            isSubscription
          )
            ? { ...item, quantity: normalizedQuantity }
            : item
        ),
      };
    }

    case 'TOGGLE_CART': {
      return {
        ...state,
        isOpen:
          typeof action.payload === 'boolean' ? action.payload : !state.isOpen,
      };
    }

    case 'CLEAR_CART': {
      return {
        ...state,
        items: [],
      };
    }

    default: {
      return state;
    }
  }
}

export interface CartContextValue {
  state: CartState;
  items: CartItem[];
  isOpen: boolean;
  dispatch: Dispatch<CartAction>;
  addItem: (item: Omit<CartItem, 'quantity'>) => void;
  removeItem: (
    productId: string,
    grindSize: string,
    bagSize: string,
    isSubscription?: boolean
  ) => void;
  updateQuantity: (
    productId: string,
    grindSize: string,
    bagSize: string,
    quantity: number,
    isSubscription?: boolean
  ) => void;
  toggleCart: (open?: boolean) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  subscriptionSavings: number;
  freeShippingThreshold: number;
  amountToFreeShipping: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

export interface CartProviderProps {
  children: ReactNode;
}

export function CartProvider({ children }: CartProviderProps) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = useCallback((item: Omit<CartItem, 'quantity'>) => {
    dispatch({ type: 'ADD_ITEM', payload: item });
  }, []);

  const removeItem = useCallback(
    (
      productId: string,
      grindSize: string,
      bagSize: string,
      isSubscription?: boolean
    ) => {
      dispatch({
        type: 'REMOVE_ITEM',
        payload: { productId, grindSize, bagSize, isSubscription },
      });
    },
    []
  );

  const updateQuantity = useCallback(
    (
      productId: string,
      grindSize: string,
      bagSize: string,
      quantity: number,
      isSubscription?: boolean
    ) => {
      dispatch({
        type: 'UPDATE_QUANTITY',
        payload: { productId, grindSize, bagSize, quantity, isSubscription },
      });
    },
    []
  );

  const toggleCart = useCallback((open?: boolean) => {
    dispatch({ type: 'TOGGLE_CART', payload: open });
  }, []);

  const clearCart = useCallback(() => {
    dispatch({ type: 'CLEAR_CART' });
  }, []);

  const { cartTotal, cartCount, subscriptionSavings, amountToFreeShipping } =
    useMemo(() => {
      let total = 0;
      let count = 0;
      let savings = 0;

      for (const item of state.items) {
        const lineSubtotal = item.price * item.quantity;
        count += item.quantity;

        if (item.isSubscription) {
          const itemSavings = lineSubtotal * SUBSCRIPTION_DISCOUNT_RATE;
          savings += itemSavings;
          total += lineSubtotal - itemSavings;
        } else {
          total += lineSubtotal;
        }
      }

      const roundedTotal = roundCurrency(total);
      const roundedSavings = roundCurrency(savings);
      const remainingToFreeShipping = roundCurrency(
        Math.max(0, FREE_SHIPPING_THRESHOLD - roundedTotal)
      );

      return {
        cartTotal: roundedTotal,
        cartCount: count,
        subscriptionSavings: roundedSavings,
        amountToFreeShipping: remainingToFreeShipping,
      };
    }, [state.items]);

  const value = useMemo<CartContextValue>(
    () => ({
      state,
      items: state.items,
      isOpen: state.isOpen,
      dispatch,
      addItem,
      removeItem,
      updateQuantity,
      toggleCart,
      clearCart,
      cartTotal,
      cartCount,
      subscriptionSavings,
      freeShippingThreshold: FREE_SHIPPING_THRESHOLD,
      amountToFreeShipping,
    }),
    [
      state,
      addItem,
      removeItem,
      updateQuantity,
      toggleCart,
      clearCart,
      cartTotal,
      cartCount,
      subscriptionSavings,
      amountToFreeShipping,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

export default CartProvider;