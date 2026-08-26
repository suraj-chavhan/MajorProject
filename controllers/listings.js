const Listing=require("../models/listing");
const axios = require("axios");

// const mbxGeoCoding = require('@mapbox/mapbox-sdk/services/Geocoding');
// const geoCodingClient = mbxGeoCoding({ accessToken: MY_ACCESS_TOKEN });
// const maptoken=process.env.MAP_TOKEN;

module.exports.index=async (req, res) => {
    const allListings = await Listing.find({});
    res.render("listings/index.ejs", { allListings }); 
}

module.exports.renderNewForm=(req, res) => { 
    res.render("listings/new.ejs");
}

module.exports.showListing=async (req, res) => {
    let { id } = req.params;

    const listing = await Listing.findById(id)
    .populate({
        path :"reviews", populate:{
            path:"author"
        },
    })
    .populate("owner");

    if (!listing) {
        req.flash("error", "Listing does not exist!");
        return res.redirect("/listings");
    }
    console.log(listing);
    res.render("listings/show.ejs", { listing });
} 


module.exports.createListing = async (req, res) => {

    let url = req.file.path;
    let filename = req.file.filename;

    const newListing = new Listing(req.body.listing);

    newListing.owner = req.user._id;
    newListing.image = { url, filename };

    let response = await axios.get(
        "https://nominatim.openstreetmap.org/search",
        {
            params: {
                q: req.body.listing.location,
                format: "jsonv2",
                limit: 1
            },
            headers: {
                "User-Agent": "Wanderlust learning project"
            }
        }
    );

    console.log("LOCATION:", req.body.listing.location);
    console.log("RESPONSE:", response.data);

    let result = response.data[0];

    if (!result) {
        req.flash("error", "Location not found!");
        return res.redirect("/listings/new");
    }

    newListing.geometry = {
        type: "Point",
        coordinates: [
            Number(result.lon),
            Number(result.lat)
        ]
    };

    await newListing.save();

    req.flash("success", "New Listing created!");
    res.redirect("/listings");
};

module.exports.rendrEditForm= async (req, res) => {

    let { id } = req.params;

    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error", "listing does not exits");
        res.redirect("/listings");
    }

let originalImageUrl = listing.image.url;
originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250");

res.render("listings/edit.ejs", { listing, originalImageUrl });

}

module.exports.updateListing=async (req, res) => {
 

    let { id } = req.params;
   let listing=await Listing.findByIdAndUpdate(id, { ...req.body.listing });

 if(typeof req.file !="undefined"){
         let url=req.file.path;
    let filename=req.file.filename;
    listing.image={url,filename};
    await listing.save();
 }

   req.flash("success","new Listing Updated");
    res.redirect(`/listings/${id}`);

}

module.exports.destroyListing= async (req,res) => {
     let { id } = req.params;
     let deletedListing= await Listing.findByIdAndDelete(id);
     console.log(deletedListing);
     req.flash("success","Listing deleted");
     res.redirect("/listings");
}