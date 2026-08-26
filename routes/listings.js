const expres=require("express");
const router=expres.Router();
const wrapAsync=require("../utils/wrapAsync.js");
const { isloggedIn ,isowner,validateListing} = require("../middleware.js");

const listingController=require("../controllers/listings.js");
const multer  = require('multer');
const{storage}=require("../cloudConfig.js");
const upload = multer({ storage });

router
.route("/")
.get(wrapAsync(listingController.index ))
.post( isloggedIn,upload.single('listing[image]'),validateListing, wrapAsync(listingController.createListing) );


// new route 
router.get("/new", isloggedIn ,listingController.renderNewForm);

router.route("/:id")
.get( wrapAsync(listingController.showListing))
.put( isloggedIn,isowner,upload.single('listing[image]'),validateListing, wrapAsync( listingController.updateListing))
.delete(isloggedIn,isowner,wrapAsync(listingController.destroyListing));

// Edit Route
router.get("/:id/edit", isloggedIn,isowner,wrapAsync(listingController.rendrEditForm));


module.exports=router;