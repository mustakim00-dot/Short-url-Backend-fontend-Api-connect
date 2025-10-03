import { nanoid } from "nanoid";
import { ShortUrl } from "../models/shortUrl.models.js";
import ApiError from "../utils/apiError.js";
import ApiSuccess from "../utils/apiSuccess.js";
import asyncHandler from "../utils/asyncHandler.js";

const createShortUrl = asyncHandler(async (req, res) => {
    const { originalUrl } = req.body;
    if(!originalUrl) {
        throw ApiError.badRequest('Original Url is required');
    }
    const shortCode = nanoid(8);
    const newUrl = await ShortUrl.create({ originalUrl, shortCode});

    return res.status(201).json(ApiSuccess.created('Short URL created successfully', newUrl));

});

const redirectUrl = asyncHandler(async (req,res) => {
    const { code } = req.params;
    const urlData = await ShortUrl.findOne({ shortCode: code });

    if(!urlData) {
        throw ApiError.notFound('Short URL not found');
    }
    urlData.clicks += 1;
    await urlData.save();
    console.log(urlData.originalUrl);

    //return res.status(201).json(ApiSuccess.ok('Redirecting to original URL', {originalUrl: urlData.originalUrl}));
    return res.redirect(urlData.originalUrl);
});

export { createShortUrl, redirectUrl };

