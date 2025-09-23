import {Container} from "inversify";
import {TYPES} from "./types";
import {UserService} from "./services/user.service";
import {UserController} from "./controllers/user.controller";
import {UserRepository} from "./repositories/user.repository";
import {ViolationRepository} from "./repositories/violation.repository";
import {ViolationService} from "./services/violation.service";
import {ViolationController} from "./controllers/violation.controller";

const container = new Container();

// User
container.bind<UserService>(TYPES.UserService).to(UserService);
container.bind<UserController>(TYPES.UserController).to(UserController);
container.bind<UserRepository>(TYPES.UserRepository).to(UserRepository);

// Violation
container.bind<ViolationService>(TYPES.ViolationService).to(ViolationService);
container.bind<ViolationController>(TYPES.ViolationController).to(ViolationController);
container.bind<ViolationRepository>(TYPES.ViolationRepository).to(ViolationRepository);

export {container};
