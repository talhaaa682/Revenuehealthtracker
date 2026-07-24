import { Router } from "express";

const router = Router();

router.get("/deals", async (req, res) => {

    res.json({

        message: "HubSpot integration starts in Commit 2."

    });

});

export default router;
