const express = require("express");
const router = express.Router();
const multer = require("multer");
const { authUserMiddleware } = require("../middlewares/auth.middleware");
const foodController = require("../controllers/food.controller");
const storage = multer.memoryStorage();
const upload = multer({ storage });

router.post("/", upload.single("video"), (req, res) => {

  console.log("file:", req.file);
  console.log("body:", req.body);

  if (!req.file) {
    return res.status(400).json({ message: "File not received" });
  }

  res.json({
    message: "File received successfully",
    file: req.file.originalname 
  });
});

router.get("/", (req, res) => {
    res.json({
        message: "GET working"
    });
});
router.post('/like',
     authUserMiddleware,
      foodController.LikeFood)

 router.post('/save',
        authUserMiddleware,
        foodController.saveFood
      )

 router.get('/save',
        authUserMiddleware,
        foodController.getSavedFood
       
 )     

module.exports = router;