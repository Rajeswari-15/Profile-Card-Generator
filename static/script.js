async function generateProfile(){

const data={

name:
document.getElementById(
"name").value,

bio:
document.getElementById(
"bio").value,

image:
document.getElementById(
"image").value,

skills:
document.getElementById(
"skills").value,

linkedin:
document.getElementById(
"linkedin").value

};

const response =
await fetch(
"/generate_profile",{

method:"POST",

headers:{
"Content-Type":
"application/json"
},

body:
JSON.stringify(data)

});

const profile =
await response.json();

document.getElementById(
"profileCard"
).innerHTML=`

<div class="card">

<img class="avatar"
src="${profile.image}"
alt="Profile">

<h2>${profile.name}</h2>

<p>${profile.bio}</p>

<h4>Skills</h4>

<p>${profile.skills}</p>

<a href="${profile.linkedin}"
target="_blank">

LinkedIn Profile

</a>

</div>

`;

}