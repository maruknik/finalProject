const TYPES = {
    //user
    UserController: Symbol.for("UserController"),
    UserService: Symbol.for("UserService"),
    UserRepository: Symbol.for("UserRepository"),

    //violation
    ViolationController: Symbol.for("ViolationController"),
    ViolationService: Symbol.for("ViolationService"),
    ViolationRepository: Symbol.for("ViolationRepository"),

};

export {TYPES};