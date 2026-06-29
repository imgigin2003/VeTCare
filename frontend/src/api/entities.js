import { request, toQueryString } from "./client";

/**
 * Creates a base44-compatible entity client backed by our REST API.
 * Methods mirror the subset of the base44 SDK the app relied on:
 *   list(sort), filter(query), create(data), update(id, data), delete(id)
 */
function createEntity(resource) {
  return {
    list(sort) {
      return request(`/${resource}${sort ? `?sort=${sort}` : ""}`);
    },
    filter(query = {}) {
      return request(`/${resource}${toQueryString(query)}`);
    },
    get(id) {
      return request(`/${resource}/${id}`);
    },
    create(data) {
      return request(`/${resource}`, { method: "POST", body: data });
    },
    update(id, data) {
      return request(`/${resource}/${id}`, { method: "PUT", body: data });
    },
    delete(id) {
      return request(`/${resource}/${id}`, { method: "DELETE" });
    },
  };
}

export const Product = createEntity("products");
export const Order = createEntity("orders");
export const Appointment = createEntity("appointments");
