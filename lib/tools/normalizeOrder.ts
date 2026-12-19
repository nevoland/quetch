import type { Field, Order } from "../types";

const isArray = Array.isArray as (value: any) => value is readonly any[];

/**
 * Returns a normalized order, which is an object with the `field` and `descending` properties.
 *
 * @param order The string or order object.
 * @returns The normalized order object.
 */
export function normalizeOrder<T>(order: Order<T>): {
  field: Field<T>;
  descending?: boolean | undefined;
} {
  if (isArray(order) || typeof order !== "object") {
    return {
      descending: false,
      field: order as any,
    };
  }
  return order as ReturnType<typeof normalizeOrder<T>>;
}
