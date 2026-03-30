var buttonColours = ["red" , "blue" , "green" , "yellow"];
var gamePattern = []
var userClickedPattern = []

var started = false;
var level = 0;


$(document).on("click",function() {
  if (!started) {
    $("#level-title").text("Level " + level);
    $(".container").removeClass("hidden");
    setTimeout(nextSequence,200);
    started = true;
  }
});

$(".btn").on("click", function () {
    var userChosenColour = $(this).attr("id");
    userClickedPattern.push(userChosenColour);

    playSound(userChosenColour);
    animatePress(userChosenColour);

    checkAnswer(userClickedPattern.length-1);
})

function checkAnswer(currentLevel) {

    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
      if (userClickedPattern.length === gamePattern.length){
        setTimeout(function () {
          nextSequence();
        }, 1000);
      }
    } else {
      playSound("wrong");
      $("body").addClass("game-over");
      $("#level-title").text("Game Over, Click to Restart");

      setTimeout(function () {
        $("body").removeClass("game-over");
      }, 200);

      
      setTimeout(function () {
        startOver();
      }, 200);
    }
}

function nextSequence() {
    userClickedPattern = [];
    level++;
    $("#level-title").text("Level " + level);
    
    var randomNumber = Math.floor(Math.random()*4);
    var randomChosenColour = buttonColours[randomNumber];
    gamePattern.push(randomChosenColour);

    $("#"+randomChosenColour).animate({
        opacity: 0.2
    },200)
    .animate({
        opacity:1
    },200);

    playSound(randomChosenColour);
}

function playSound(key) {
    var audio= new Audio("./sounds/"+key+".mp3");
    audio.play();
}

function animatePress(currentColour) {
    $("#"+currentColour).addClass("pressed");
    setTimeout(function () {
        $("#"+currentColour).removeClass("pressed")
    },100);
}

function startOver() {
  $(".container").addClass("hidden");
  level = 0;
  gamePattern = [];
  started = false;
}
