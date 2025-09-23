import Router from "koa-router";
import {ViolationController} from "../controllers/violation.controller";
import {TYPES} from "../types";
import {container} from '../inversify.config';
import {IdParamDto} from "../dtos/id-param.dto";
import {validateParams} from "../middleware/validate-params";

const router = new Router({prefix: '/violations'});

const violationController = container.get<ViolationController>(TYPES.ViolationController);

router.get('/', ctx => violationController.findAll(ctx));
router.get('/:id', validateParams(IdParamDto), ctx => violationController.findOne(ctx));
router.get('/date/:date', ctx => violationController.findByDate(ctx));
router.post('/', ctx => violationController.create(ctx));
router.patch('/:id', validateParams(IdParamDto), ctx => violationController.update(ctx));
router.delete('/:id', validateParams(IdParamDto), ctx => violationController.delete(ctx));

export default router;
