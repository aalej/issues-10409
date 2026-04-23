const { onValueUpdated } = require("firebase-functions/database");

exports.onValueUpdated = onValueUpdated("/users/{uid}", (event) => {
    console.log("--- Some update 3");
    console.log("--- Value before!" + event.data.before.val().name);
    console.log("--- Value updated!" + event.data.after.val().name);
});
