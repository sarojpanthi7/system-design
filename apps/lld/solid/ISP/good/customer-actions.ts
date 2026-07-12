import { Authenticantable } from "./authenticantable";

export interface CustomerActions extends Authenticantable{
    createOrder(): void;
}