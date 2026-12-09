console.log("aaaaaaaaaaaaaaaaaaaaaa");
function write() {

    let name = document.getElementById("name").value;
    console.log(name);
    let nameMessage = "";

    let animal1 = document.getElementById("animal1").value;
    console.log(animal1);
    let animal1Message = "";

    let adjective1 = document.getElementById("adjective1").value;
    console.log(adjective1);
    let adjective1Message = "";

    let adjective2 = document.getElementById("adjective2").value;
    console.log(adjective2);
    let adjective2Message = "";

    let adjective3 = document.getElementById("adjective3").value;
    console.log(adjective3);
    let adjective3Message = "";

    let verb1 = document.getElementById("verb1").value;
    console.log(verb1);
    let verb1Message = "";

    let verb2 = document.getElementById("verb2").value;
    console.log(verb2);
    let verb2sMessage = "";

    let item = document.getElementById("item").value;
    console.log(item);
    let itemMessage = "";

    let verb3 = document.getElementById("verb3").value;
    console.log(verb3);
    let verb3Message = "";

    let verb4 = document.getElementById("verb4").value;
    console.log(verb4);
    let verb4Message = "";

    let location = document.getElementById("location").value;
    console.log(location);
    let locationMessage = "";

    let animal2 = document.getElementById("animal2").value;
    console.log(animal2);
    let animal2Message = "";

    let noun = document.getElementById("noun").value;
    console.log(noun);
    let nounMessage = "";

    let verb5 = document.getElementById("verb5").value;
    console.log(verb5);
    let verb5Message = "";

    let verb6 = document.getElementById("verb6").value;
    console.log(verb6);
    let verb6Message = "";

    let verb7 = document.getElementById("verb7").value;
    console.log(verb7);
    let verb7Message = "";

    let verb8 = document.getElementById("verb8").value;
    console.log(verb8);
    let verb8Message = "";

    let verb9 = document.getElementById("verb9").value;
    console.log(verb9);
    let verb9Message = "";

    let verb10 = document.getElementById("verb10").value;
    console.log(verb10);
    let verb10Message = "";

    let verb11 = document.getElementById("verb11").value;
    console.log(verb11);
    let verb11Message = "";

    let verb12 = document.getElementById("verb12").value;
    console.log(verb12);
    let verb12Message = "";

    let verb13 = document.getElementById("verb13").value;
    console.log(verb13);
    let verb13Message = "";

    let gender = document.querySelector('input[name="gender"]:checked').value;
    console.log(gender);

    let gender2 = document.querySelector('input[name="gender2"]:checked').value;
    console.log(gender2);

    let dream = document.querySelector('input[name="dream"]:checked').value;
    console.log(dream);

    let dreammessage = "";

    if (dream == "real") {
        dreammessage = "they fall iont o a dreamles sleep";
        document.getElementById('imgout').innerHTML = `<img class="img-fluid" src='images/Dog.in.sleep.jpg'>`;
    } else if (dream == "dream") {
        dreammessage = "the chase contiues and they will sucseed!!!!!!";
        document.getElementById('imgout').innerHTML = `<img class="img-fluid" src='images/dn9mdcn-76cd6112-40ed-4e54-986d-677dcdaa17ba.jpg'>`;
    }
    console.log(dreammessage);




    document.getElementById("output").innerHTML = `<p>
Once upon a time there was a ${animal1} named ${name}. ${gender} was a ${adjective1}, ${adjective2}, ${adjective3} ${animal1}. One day ${gender} was ${verb1} through the field, ${verb2} through the tall grass enjoying life and the sun on ${gender2} fur. The warmth of the sun radiates through ${gender2} body from head to tail giving ${gender2} energy like ${gender} is a solar powered ${item} ${verb3}, drool machine. 
As ${gender} ${verb4} through the ${location}, ${gender} sees a ${animal2} and ${gender2} intense eyes focus in on it. With the focus of a ${noun}, ${gender} ${verb5} off to ${verb6} the ${animal2} ignoring her owners call to come back. ${gender} is caught up in the thrill of the ${verb7}. With the wind weaving through ${gender2} hair as ${gender} ${verb8} faster, as the ${animal2} pics up speed. ${gender2} hart ${verb9} like an engine pumping adrenalin trough ${gender2} body like fuel in a sports car pushing its limits. As ${gender} ${verb10}, ${gender} inches closer to the ${animal2}.
 As the ${animal2} fills ${gender2} vision the drool starts to ${verb11} freely, ${verb12} on the ground like rain ${verb13} the grass. Then as the moment comes, she can practically taste the ${animal2}. as her jaws open wide and prepares to snatch the ${animal2}, ${gender} wakes up with a start. It was the dream again, as ${gender} puts ${gender2}  head down with a sigh.
</p>


${dreammessage}`;



}