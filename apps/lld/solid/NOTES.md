# Solid Principle

    - It help us to write clean, maintainable and scalable code.

# S: Single Responsibility Principle

    - A class must have only a single reason to change.

# O: Open/Closed Principle

    - Open for extension and closed for modification.
      Eg. Initially our project supports eSewa(Everything works) only. One month later manager says add khalti.
      So we modify the class. Another month they say to add ConnectIPS we have to modify it again and agian.

      In this case Every time the business adds a new payment method... we modify PaymentService Agian again and again.
      Working in same file we may accidently break other things and create bug on existing working code.

      - We want to add khalti
      - While editing the same PaymentService eSewa is broke mistakenly
      - Now users can't pay with eSewa even though it was never added because of eSewa, it is due to addition of
        khalti in Payment Service.

# L: Liskov Substution Principle

    - If class B is subtype of class A, Then we must be able to change object of A without changing the behaviour
      of B.

      Subclass should preserve the capabilities of parent not narrow it down.

# I: Interface Segmentation Principle

    - A class should not implement the unnecessary function which are not needed.

# D: Dependency Inversion Principle

    - Classes should depend on interfaces rather than concrete classes.
