let environmentTitle = "Endless Street";

let environmentElements = ["an unmoving sun sits over head, but it really isn't too warm out", "the chipped pavement makes the whole place look like plastic", "the houses and apartments all have (mostly) fake doors", "some windows have lights, but they go out quickly when you notice"];

let freakedout = false

let mainEntity = {
    name: "lil' guy",
    type: "robotic",
    mood: "Scared",
    isMoving: true,
    favoriteElement: environmentElements[1]
};

//this sets up the basis for how the surroundings are cycled
let counter = 0
let subcounter = 0

//this click function cycles surroundings text, refreshing when it reaches the end
$("#surroundings").click(function(){
    counter = counter + 1;
    subcounter = subcounter + 1;
    if (subcounter > 4) subcounter = subcounter - 4;
    console.log(counter);
    console.log(subcounter-1);
    $("#surroundings").html("you've looked around " + counter + " time(s). You may have missed something.");
    $("#top h3").html(environmentElements[subcounter-1]);
    console.log(environmentElements[subcounter-1])
});

//this click function grabs the mood from the mainentity variable and displays it
$("#feelings").click(function(){
    $("#top h3").html("Lil guy: " + mainEntity.mood + ".");

    console.log(mainEntity.mood)
}); 

//a two part JQuery function that sees our guy shy away from the user
$("#stupid_thing").mouseenter(function(){
    console.log("entered!")
   $("#stupid_thing").animate({opacity: "50%"},"500ms","swing");
   $("#little_guy_notice").html("Little guy is scared of you!");
});

$("#stupid_thing").mouseleave(function(){
    console.log("left!")
   $("#stupid_thing").animate({opacity: "100%"},"500ms","swing");
   $("#little_guy_notice").html("Hey little guy, what are you thinking of doing?");
}); 