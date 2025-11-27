// import packages
import { Router } from "express";
import {
  getAllSnippets,
  addSnippet,
  getSingleSnippet, 
  updateSnippet,
  deleteSnippet
} from "../controllers/snippets.js";

// create router and config
const router = Router();

router.get("/", getAllSnippets);
router.post("/", addSnippet);
router.get("/:snippetId", getSingleSnippet);
router.patch("/:snippetId", updateSnippet);
router.delete("/:snippetId", deleteSnippet);


export default router;
