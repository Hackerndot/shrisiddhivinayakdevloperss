import { Router } from "express";
import { enquirySubmit, getPropertyDetails, getProperties, getSettings } from "../controller/clientController.js";


const router = Router();
router.get("/properties", getProperties);
router.post("/enquiry-submit", enquirySubmit);
router.get("/property/:id", getPropertyDetails);
router.get("/settings", getSettings);
/*
*/


export default router;