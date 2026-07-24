import { Router } from "express";

const router = Router();

router.get("/", async (req, res) => {

    res.json({
        message: "Dashboard endpoint coming next commit."
    });

});

export default router;
