import express from "express";
const router = express.Router();


import error from "../utilities/error.js";
import comments from "../data/comments.js"


// import posts from "../data/posts.js";

router.route("/")
.get((req, res) => {
     const comment = [{
        id: comments.length + 1,
        userId: req.body.userId,
        postId: req.body.postId,
        body: req.body.body
    }];
  
}).post((req, res, next) => {
    const comment = [{
        id: comments.length + 1,
        userId: req.body.userId,
        postId: req.body.postId,
        body: req.body.body
    }];
    // console.log(1)
    comments.push(comment)
    res.json(comment)
    next();
})

router.get("/", (req, res) => {
  let result = comments;

  if (req.query.userId) {
    result = result.filter(
      (c) => c.userId == req.query.userId
    );
  }

  if (req.query.postId) {
    result = result.filter(
      (c) => c.postId == req.query.postId
    );
  }

  res.json(result);
});

export default router;
