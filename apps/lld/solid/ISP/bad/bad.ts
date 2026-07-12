interface User{

    login(): void; //user logs in

    createOrder(): void; //user creates order

    addProduct(): void //Admin logs in and and can add the product

    processOrder(): void //Admin will verify and process the orders

    /**
     * In this case if I make a client `Customer` & `Admin` the Customer will implement unnecessary functions (addProduct, processOrder) which they dont need
     * This even increases the security Risk in the System so we segment
     */
}
