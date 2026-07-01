<!DOCTYPE html>
<html lang="en">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Barber Booking - Login</title>
    <link rel="stylesheet" href="style.css">
    <link rel="stylesheet" href="admin_style.css">
</head>

<body>
    <header>
        <div id="sidebar">
            <h2>Barber Booking App</h2>
            <a href="#" class="sidebar-link active" data-section="main-content">Login</a>
            <a href="#" class="sidebar-link" data-section="register">Register</a>
        </div>
    </header>

    <main id="content">
        <div id="main-content" class="container section">
            <h2>Login</h2>
            <form  method="post" action="getIn.php">
                <input id="email" type="email" name='email' placeholder="Email" required>
                <input id="login-password" type="password" name='pass' placeholder="Password" required> <!-- Changed id -->
                        <button type="submit">Login</button>
   
            </form>
        </div>
        <div id="register" class="section hidden">
            <h2>Create Account</h2>
            <form method='post' action="regForm.php">
                <div class="login-type-toggle">
                    <span>User</span>
                    <label class="switch">
                        <input aria-label="login-type-toggle" type="checkbox" name='admin' id="accountTypeToggle">
                        <span class="slider round"></span>
                    </label>
                    <span>Admin</span>
                </div>
                <input id="name" name='nama' type="text" placeholder="Full Name" required>
                <input id="register-email" name='email' type="email" placeholder="Email" required> <!-- Changed id -->
                <input id="register-password" name='pass1' type="password" placeholder="Password" required> <!-- Changed id -->
                <input id="confirm-password" name='pass2' type="password" placeholder="Confirm Password" required>
                <button type="submit">Create Account</button>
            </form>
            <p>Already have an account? <a href="index.php">Login</a></p>
        </div>
    </main>

    <script src="main.js"></script>
</body>


</html>