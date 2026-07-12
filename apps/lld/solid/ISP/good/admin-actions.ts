import { Authenticantable } from "./authenticantable";

export interface AdminActions extends Authenticantable {

    addProduct(): void;

    processOrders(): void;

}