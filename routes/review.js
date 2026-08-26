const expres=require("express");
const router=expres.Router({mergeParams : true});
const wrapAsync=require("../utils/wrapAsync.js");
// const ExpressError=require("../utils/ExpressError.js");
const Review = require("../models/review.js");
// const {  reviewSchema } = require("../schema.js");
const Listing = require("../models/listing.js");
const {validatereview,isloggedIn,isReviewauthor}=require("../middleware.js");

const reviewController=require("../controllers/review.js");




// Review post route
router.post( "/",isloggedIn,
         validatereview, wrapAsync (reviewController.createReview)
);

// Review delete route

router.delete("/:reviewId", isloggedIn,isReviewauthor,wrapAsync(reviewController.destroyReview));

module.exports=router;