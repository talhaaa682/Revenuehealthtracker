import { Router } from "express";
import RevenueService from "../services/revenue.service.js";

const router = Router();

router.get("/", async (req, res, next) => {

    try {

        const revenue = await RevenueService.getDashboard(
            req.query.month,
            req.query.scope
        );

        res.json(revenue);

    } catch (err) {

        next(err);

    }

});

export default router;
