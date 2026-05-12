$(document).ready(function() {

    // Helper
    function getUsers(){ return JSON.parse(localStorage.getItem("users"))||[]; }
    function saveUsers(users){ localStorage.setItem("users", JSON.stringify(users)); }
    function getCurrentUser(){ return localStorage.getItem("currentUser"); }

    // Login
    $("#loginBtn").click(function(){
        let username=$("#login-username").val();
        let password=$("#login-password").val();
        let user=getUsers().find(u=>u.username===username && u.password===password);
        if(user){ localStorage.setItem("currentUser", username); window.location.href="dashboard.html"; }
        else $("#login-msg").text("Invalid username or password").css("color","red");
    });
  
    // Register
    $("#registerBtn")?.click(function(){
        let username=$("#reg-username").val(); let password=$("#reg-password").val();
        if(!username||!password){ $("#register-msg").text("Fill all fields").css("color","red"); return; }
        let users=getUsers();
        if(users.find(u=>u.username===username)){ $("#register-msg").text("Username exists").css("color","red"); return; }
        users.push({username,password}); saveUsers(users);
        $("#register-msg").text("Registered! Redirecting...").css("color","green");
        setTimeout(()=>window.location.href="index.html",1500);
    });

    // Dashboard
    if($("#user-display").length){
        let currentUser=getCurrentUser();
        if(!currentUser) window.location.href="index.html";
        else $("#user-display").text(currentUser);
    }

    // Users page
    if($("#users-list").length){
        let users=getUsers(); $("#users-list").empty();
        users.forEach(u=>$("#users-list").append(`<div class="user-card">${u.username}</div>`));
    }

    // Analysis page
    if($("#user-analysis").length){
        let currentUser=getCurrentUser();
        $("#user-analysis").html(`
            <h3>${currentUser}'s Workout Stats</h3>
            <p>Total Workouts Completed: 12</p>
            <p>Push: 4, Pull: 4, Legs: 4</p>
            <p>Next Goal: Add 2 extra pull workouts</p>
        `);
    }

    // Logout
    $("#logoutBtn")?.click(function(){
        localStorage.removeItem("currentUser"); window.location.href="index.html";
    });

    // Settings update
    $("#updateBtn")?.click(function(){
        let newUsername=$("#new-username").val(); let newPassword=$("#new-password").val();
        let users=getUsers(); let currentUser=getCurrentUser();
        let user=users.find(u=>u.username===currentUser);
        if(user){ if(newUsername)user.username=newUsername; if(newPassword)user.password=newPassword;
            saveUsers(users); localStorage.setItem("currentUser",newUsername||currentUser);
            $("#update-msg").text("Updated successfully!").css("color","green");
        } else $("#update-msg").text("User not found").css("color","red");
    });

});
