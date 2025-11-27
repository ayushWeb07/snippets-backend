import { Snippet } from "../models/Snippet.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";

import addOrUpdateSnippetValidator from "../utils/validations/add-or-update-snippet.js";

import mongoose from "mongoose";

// get all the snippets
const getAllSnippets = async (req, res) => {
  try {
    // get the snippets
    const snippets = await Snippet.find();

    // send the response
    return res.status(200).json(
      new ApiResponse("Successfully fetched all the snippets", 200, {
        snippets,
      })
    );
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      isSuccess: error.isSuccess || false,
      message:
        error.message || "Something went wrong while fetching all the snippets",
      errors: error.errors || [],
    });
  }
};

// add snippet
const addSnippet = async (req, res) => {
  try {
    // get snippet details -> title, code
    const { title, code } = req.body;

    // validation -> title, code
    await addOrUpdateSnippetValidator
      .validate({
        title,
        code,
      })
      .catch((err) => {
        throw new ApiError("Validation error", 400, err);
      });

    // check if snippet already exists
    const existingSnippet = await Snippet.findOne({
      title,
    });

    if (existingSnippet) {
      throw new ApiError("Snippet already exists", 409);
    }

    // add the snippet and save in the DB
    const addedSnippet = await Snippet.create({
      title,
      code,
    });

    if (!addedSnippet) {
      throw new ApiError("Something went wrong while adding a new snippet", 500);
    }

    // return the response
    return res
      .status(201)
      .json(new ApiResponse("Successfully add the snippet", 201, addedSnippet));
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      isSuccess: error.isSuccess || false,
      message: error.message || "Something went wrong while adding a new snippet",
      errors: error.errors || [],
    });
  }
};

// get the single snippet
const getSingleSnippet = async (req, res) => {
  try {
    // get the snippet
    const { snippetId } = req.params;
    const snippet = await Snippet.findById(snippetId);

    if (!snippet) {
      throw new ApiError("Invalid snippet found", 401);
    }

    // send the response
    return res
      .status(200)
      .json(
        new ApiResponse("Successfully fetched the snippet", 200, { snippet })
      );
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      isSuccess: error.isSuccess || false,
      message:
        error.message || "Something went wrong while fetching the snippet",
      errors: error.errors || [],
    });
  }
};

// update snippet
const updateSnippet = async (req, res) => {
  try {
    // get snippet details -> title, code
    const { title, code } = req.body;

    // validation -> title, code
    await addOrUpdateSnippetValidator
      .validate({
        title,
        code,
      })
      .catch((err) => {
        throw new ApiError("Validation error", 400, err);
      });

    // get the snippet from the req.params and update
    const { snippetId } = req.params;

    const snippet = await Snippet.findByIdAndUpdate(
      snippetId,
      {
        title,
        code,
      },
      { new: true, runValidators: true }
    );

    if (!snippet) {
      throw new ApiError("Invalid snippet found", 401);
    }

    // send the response
    return res
      .status(200)
      .json(
        new ApiResponse("Successfully updated the snippet", 200, { snippet })
      );
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      isSuccess: error.isSuccess || false,
      message:
        error.message || "Something went wrong while updating the snippet",
      errors: error.errors || [],
    });
  }
};

// delete the snippet
const deleteSnippet = async (req, res) => {
  try {
    // get the snippet
    const { snippetId } = req.params;
    const deletedSnippet = await Snippet.findByIdAndDelete(snippetId);

    if (!deletedSnippet) {
      throw new ApiError("Invalid snippet found", 401);
    }

    // send the response
    return res.status(200).json(
      new ApiResponse("Successfully deleted the snippet", 200, {
        deletedSnippet,
      })
    );
  } catch (error) {
    return res.status(error.statusCode || 500).json({
      isSuccess: error.isSuccess || false,
      message:
        error.message || "Something went wrong while deleting the snippet",
      errors: error.errors || [],
    });
  }
};

export {
  getAllSnippets,
  addSnippet,
  getSingleSnippet,
  updateSnippet,
  deleteSnippet,
};
