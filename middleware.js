const Listing=require("./models/listing");
const ExpressError=require("./utils/ExpressError.js");
const { listingSchema ,reviewSchema } = require("./schema.js");
const Review = require("./models/review.js");

module.exports.isloggedIn=(req,res,next) => {
     if (!req.isAuthenticated()) {
        // redirect url
        req.session.redirectUrl=req.originalUrl;
        req.flash("error", "you must be logged in to create listing!");
        return res.redirect("/login");
    }

    next();
}

module.exports.saveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl;
    }

    next();
}

module.exports.isowner= async (req,res,next)=> {
      let { id } = req.params;
    let listing= await Listing.findById(id);
    if(!listing.owner.equals(res.locals.currUser._id)){
        req.flash("error","you are not owner of this listing !");
       return res.redirect(`/listings/${id}`);
    }
    next();
}

module.exports.validateListing=(req,res,next) => {
    const {error}=listingSchema.validate(req.body);
    if(error){
        let errmsg=error.details.map(el => el.message).join(",");
        throw new ExpressError(errmsg, 400);
    } else {
        next();
    }
};

module.exports.validatereview=(req,res,next) => {
    const {error}=reviewSchema.validate(req.body);
    if(error){
        let errmsg=error.details.map(el => el.message).join(",");
        throw new ExpressError(errmsg, 400);
    } else {
        next();
    }
};

module.exports.isReviewauthor= async (req,res,next)=> {
      let { id,reviewId } = req.params;
    let review= await Review.findById(reviewId);
    if(!review.author.equals(res.locals.currUser._id)){
        req.flash("error","you are not author of this review !");
       return res.redirect(`/listings/${id}`);
    }
    next();
}