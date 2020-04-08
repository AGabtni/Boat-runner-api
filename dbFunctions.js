
var firebase = require('firebase');
var uuid = require('uuid');




const firebaseConfig = {
    apiKey: "AIzaSyDez1bo9-R02UCzXI0S6bUX1lgQL1wg1kg",
    authDomain: "boat-runner-api.firebaseapp.com",
    databaseURL: "https://boat-runner-api.firebaseio.com",
    projectId: "boat-runner-api",
    storageBucket: "boat-runner-api.appspot.com",
    messagingSenderId: "888140836709",
    appId: "1:888140836709:web:485c3e2647678aaaf7bb8c"
};
firebase.initializeApp(firebaseConfig);






const getAll = (res) => {

    var userReference = firebase.database().ref("/Scores/");

    userReference.on("value",
        function(snapshot) {
            
            var entries = []; 
            snapshot.forEach(function(childSnapshot){
                    entries.push(childSnapshot.val())


            });
            res.json(entries);
            userReference.off("value");
        },
        function(errorObject) {
            res.json("The read failed: " + errorObject.code);
        });
}

const put = (req, res) => {

    var name = req.body.Name;
    var score = req.body.Score;

    if(score == 0){
        res.send("Invalid score");
        return ;
    }

    var query = firebase.database().ref("/Scores/").orderByKey();
    var foundEntry = false;
    query.once("value")
        .then(function(snapshot) {
            snapshot.forEach(function(childSnapshot) {
                if (childSnapshot.val().Name == name) {
                    res.send("User already exists .");
                    foundEntry = true;
                }


            });
            if (!foundEntry) {
                var referencePath = '/Scores/' + uuid.v1() + '/';
                var userReference = firebase.database().ref(referencePath);
                userReference.set({ Name: name, Score: score },
                    function(error) {
                        if (error) {
                            res.send("Data could not be saved." + error);
                        }
                        else {
                            res.json("Data saved successfully.");

                        }
                    });

            }




        });




}


const update = (req, res) => {


	var name = req.body.Name;
	var score = req.body.Score;

	var query = firebase.database().ref("/Scores/").orderByKey();
    var foundEntry = false;
    var entryId ; 
    query.once("value")
        .then(function(snapshot) {
            snapshot.forEach(function(childSnapshot) {
                if (childSnapshot.val().Name == name) {
                    
                    foundEntry = true;
                    entryId = childSnapshot.key;
                }


            });
            if (foundEntry) {
                var referencePath = '/Scores/' + entryId + '/';
                var userReference = firebase.database().ref(referencePath);
                userReference.update({ Name: name, Score: score },
                    function(error) {
                        if (error) {
                            res.send("Data could not be updated." + error);
                        }
                        else {
                            res.json("Data updated successfully.");

                        }
                    });

            }else{

                res.send("No score found  for : "+name);
            }




        });



}
exports.getAll = getAll;
exports.put = put;
exports.update = update;