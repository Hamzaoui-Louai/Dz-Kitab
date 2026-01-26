//imports
import multer from "multer";

//note for front end later on : 
/*
the input tag for this should look smt like 
<input type="file" name="pfpImage" accept="image/*" />

*/

//Upload pfp
export function uploadPfpMiddleware(req, res, next) {
    const storage = multer.memoryStorage();
    const upload = multer({
        storage,
        limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
        fileFilter: (req, file, cb) => {
        if (!file.mimetype.startsWith("image/")) {
            return cb(new Error("The image you sent is too big or not an image."));
        }
        cb(null, true);
        },
    }).single("pfpImage");

    upload(req, res, function (err) {
        if (err) return res.status(400).json({ message: "The image you sent is too big or not an image." });
        next();
    });
}

//note for front end later on : 
/*
the input tag for this should look smt like 
<input type="file" name="announcementPictures" accept="image/*" multiple />
*/

//Upload announcement pictures
export function uploadAnnouncementPicturesMiddleware(req, res, next) {
    const storage = multer.memoryStorage();
    const upload = multer({
        storage,
        limits: { fileSize: 5 * 1024 * 1024 }, // 5MB per file
        fileFilter: (req, file, cb) => {
        if (!file.mimetype.startsWith("image/")) {
            return cb(new Error("One or more files are too big or not images."));
        }
        cb(null, true);
        },
    }).array("announcementPictures", 5); // max 5 files

    upload(req, res, function (err) {
        if (err) return res.status(400).json({ message: "One or more files are too big or not images." });
        console.log(req.files)
        next();
    });
}