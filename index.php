<?php
    session_start();
    
    $showWelcome = false;
    if (isset($_SESSION['logged_in']) && $_SESSION['logged_in'] && !isset($_SESSION['welcome_shown'])) {
        $showWelcome = true;
        $_SESSION['welcome_shown'] = true; // Prevent showing again on refresh
    }

    $logged_in = isset($_SESSION['logged_in']) && $_SESSION['logged_in'];
    $user_name = $_SESSION['user_name'] ?? '';
    $user_email = $_SESSION['user_email'] ?? '';
    $user_avatar = $_SESSION['user_avatar'] ?? 'default-avatar.png';
?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>ElectraTech - Premium Electronics Store</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <script src="./assets/script/animations/header_animation.js"></script>
    <script src="./assets/script/animations/animations_scroll.js"></script>
    <style>
        /* Reset and Base Styles */
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        :root {
            --primary-black: #121212;
            --secondary-black: #1e1e1e;
            --accent-black: #2a2a2a;
            --primary-white: #ffffff;
            --secondary-white: #f5f5f5;
            --accent-color: #ff3c00;
        }

        body {
            background-color: var(--secondary-white);
            color: var(--primary-black);
            line-height: 1.6;
            overflow-x: hidden;
        }

        .container {
            width: 90%;
            max-width: 1200px;
            margin: 0 auto;
        }

        /* Logout Confirmation Modal */
        .logout-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.7);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 3000;
            opacity: 0;
            transition: opacity 0.3s ease;
        }

        .logout-modal.active {
            opacity: 1;
        }

        .logout-modal-content {
            background: white;
            border-radius: 12px;
            max-width: 400px;
            width: 90%;
            padding: 2rem;
            text-align: center;
            transform: scale(0.9);
            transition: transform 0.3s ease;
        }

        .logout-modal.active .logout-modal-content {
            transform: scale(1);
        }

        .logout-icon {
            font-size: 3rem;
            color: #ff3c00;
            margin-bottom: 1rem;
        }

        .logout-modal h3 {
            margin-bottom: 1rem;
            color: var(--primary-black);
        }

        .logout-modal p {
            margin-bottom: 2rem;
            color: #666;
        }

        .logout-actions {
            display: flex;
            gap: 1rem;
            justify-content: center;
        }

        .logout-cancel {
            background: #f0f0f0;
            color: var(--primary-black);
            border: none;
            padding: 0.8rem 2rem;
            border-radius: 4px;
            cursor: pointer;
            font-weight: 600;
            transition: background 0.3s;
        }

        .logout-cancel:hover {
            background: #e0e0e0;
        }

        .logout-confirm {
            background: #ff3c00;
            color: white;
            border: none;
            padding: 0.8rem 2rem;
            border-radius: 4px;
            cursor: pointer;
            font-weight: 600;
            transition: background 0.3s;
            text-decoration: none;
            display: inline-block;
        }

        .logout-confirm:hover {
            background: #e03500;
        }
        /* Scroll to Top Button */
        .scroll-to-top {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: var(--accent-color);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            display: none;
            justify-content: center;
            align-items: center;
            font-size: 1.2rem;
            box-shadow: 0 4px 15px rgba(255, 60, 0, 0.3);
            transition: all 0.3s ease;
            z-index: 1000;
            animation: fadeIn 0.5s ease;
        }

        .scroll-to-top:hover {
            background: #e03500;
            transform: translateY(-3px);
            box-shadow: 0 6px 20px rgba(255, 60, 0, 0.4);
        }

        .scroll-to-top:active {
            transform: translateY(-1px);
        }

        @keyframes bounce {
            0%, 20%, 50%, 80%, 100% {
                transform: translateY(0);
            }
            40% {
                transform: translateY(-10px);
            }
            60% {
                transform: translateY(-5px);
            }
        }

        .scroll-to-top.bounce {
            animation: bounce 2s infinite;
        }

        /* Responsive adjustments */
        @media (max-width: 768px) {
            .scroll-to-top {
                bottom: 20px;
                right: 20px;
                width: 45px;
                height: 45px;
                font-size: 1.1rem;
            }
        }

        @media (max-width: 576px) {
            .scroll-to-top {
                bottom: 15px;
                right: 15px;
                width: 40px;
                height: 40px;
                font-size: 1rem;
            }
        }

        /* Premium Welcome Message Styles */
        .welcome-message {
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%) scale(0.3);
            background: linear-gradient(135deg, 
                rgba(18, 18, 18, 0.95) 0%, 
                rgba(30, 30, 30, 0.95) 50%, 
                rgba(42, 42, 42, 0.95) 100%);
            color: white;
            padding: 3rem 4rem;
            border-radius: 24px;
            font-size: 3rem;
            font-weight: 800;
            text-align: center;
            z-index: 9999;
            opacity: 0;
            box-shadow: 
                0 25px 80px rgba(255, 60, 0, 0.3),
                0 0 0 1px rgba(255, 255, 255, 0.1),
                inset 0 1px 0 rgba(255, 255, 255, 0.1);
            animation: premiumEntrance 1s cubic-bezier(0.23, 1, 0.32, 1) forwards;
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.08);
            overflow: hidden;
            font-family: 'Segoe UI', system-ui, sans-serif;
        }

        .welcome-message::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, 
                transparent, 
                rgba(255, 60, 0, 0.1), 
                transparent);
            animation: shimmer 3s ease-in-out;
        }

        .welcome-message::after {
            content: '';
            position: absolute;
            top: -2px;
            left: -2px;
            right: -2px;
            bottom: -2px;
            background: linear-gradient(45deg, 
                #ff3c00, 
                #ff6b00, 
                #ff3c00, 
                #ff8c00, 
                #ff3c00);
            border-radius: 26px;
            z-index: -1;
            opacity: 0.8;
            animation: gradientShift 3s ease-in-out infinite;
            filter: blur(5px);
        }

        .welcome-message.boom-out {
            animation: premiumExit 0.8s cubic-bezier(0.68, -0.55, 0.265, 1.55) forwards;
        }

        .welcome-icon {
            font-size: 4rem;
            margin-bottom: 1.5rem;
            display: block;
            background: linear-gradient(135deg, #ff3c00, #ff6b00);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            animation: iconFloat 2s ease-in-out infinite;
            filter: drop-shadow(0 5px 15px rgba(255, 60, 0, 0.4));
        }

        .welcome-text {
            line-height: 1.3;
            text-shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
        }

        .welcome-name {
            background: linear-gradient(135deg, #ffffff, #ffd700);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            font-size: 3.5rem;
            font-weight: 900;
            display: block;
            margin-top: 0.5rem;
            text-shadow: 0 4px 30px rgba(255, 215, 0, 0.3);
            position: relative;
        }

        .welcome-name::after {
            content: '';
            position: absolute;
            bottom: -5px;
            left: 0;
            width: 100%;
            height: 3px;
            background: linear-gradient(90deg, transparent, #ff3c00, transparent);
            animation: lineExpand 2s ease-in-out;
        }

        @keyframes premiumEntrance {
            0% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.2) rotate(-15deg);
                filter: blur(20px);
            }
            60% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1.05) rotate(3deg);
                filter: blur(0);
            }
            80% {
                transform: translate(-50%, -50%) scale(0.98) rotate(-1deg);
            }
            100% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1) rotate(0deg);
                filter: blur(0);
            }
        }

        @keyframes premiumExit {
            0% {
                opacity: 1;
                transform: translate(-50%, -50%) scale(1) rotate(0deg);
                filter: blur(0);
            }
            20% {
                opacity: 0.9;
                transform: translate(-50%, -50%) scale(1.1) rotate(2deg);
                filter: blur(1px);
            }
            50% {
                opacity: 0.7;
                transform: translate(-50%, -50%) scale(1.3) rotate(-3deg);
                filter: blur(3px);
            }
            80% {
                opacity: 0.3;
                transform: translate(-50%, -50%) scale(0.8) rotate(5deg);
                filter: blur(8px);
            }
            100% {
                opacity: 0;
                transform: translate(-50%, -50%) scale(0.1) rotate(10deg);
                filter: blur(15px);
            }
        }

        @keyframes gradientShift {
            0%, 100% {
                opacity: 0.6;
                transform: scale(1);
            }
            50% {
                opacity: 0.8;
                transform: scale(1.02);
            }
        }

        @keyframes shimmer {
            0% {
                left: -100%;
            }
            50% {
                left: 100%;
            }
            100% {
                left: 100%;
            }
        }

        @keyframes iconFloat {
            0%, 100% {
                transform: translateY(0px) scale(1);
            }
            50% {
                transform: translateY(-10px) scale(1.05);
            }
        }

        @keyframes lineExpand {
            0% {
                width: 0%;
                opacity: 0;
            }
            50% {
                width: 100%;
                opacity: 1;
            }
            100% {
                width: 100%;
                opacity: 0;
            }
        }

        /* Premium Particle Effects */
        .welcome-particle {
            position: absolute;
            width: 6px;
            height: 6px;
            background: radial-gradient(circle, #ff3c00, #ff6b00);
            border-radius: 50%;
            pointer-events: none;
            opacity: 0;
            box-shadow: 0 0 15px #ff3c00;
        }

        .welcome-sparkle {
            position: absolute;
            width: 4px;
            height: 4px;
            background: white;
            border-radius: 50%;
            pointer-events: none;
            opacity: 0;
            box-shadow: 0 0 10px white;
        }

        @keyframes particleFly {
            0% {
                opacity: 1;
                transform: translate(0, 0) scale(1) rotate(0deg);
            }
            100% {
                opacity: 0;
                transform: translate(var(--tx), var(--ty)) scale(0) rotate(360deg);
            }
        }

        @keyframes sparkleTwinkle {
            0%, 100% {
                opacity: 0;
                transform: scale(0);
            }
            50% {
                opacity: 1;
                transform: scale(1);
            }
        }

        /* Background dim effect */
        .welcome-overlay {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.7);
            z-index: 9998;
            opacity: 0;
            animation: overlayFade 0.5s ease-out forwards;
        }

        .welcome-overlay.fade-out {
            animation: overlayFadeOut 0.6s ease-in forwards;
        }

        @keyframes overlayFade {
            0% { opacity: 0; }
            100% { opacity: 1; }
        }

        @keyframes overlayFadeOut {
            0% { opacity: 1; }
            100% { opacity: 0; }
        }
        
        /* New Smooth Scrolling Animations */
        /* Scroll to Top Button */
    .scroll-to-top {
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 50px;
        height: 50px;
        background: var(--accent-color);
        color: white;
        border: none;
        border-radius: 50%;
        cursor: pointer;
        display: none;
        justify-content: center;
        align-items: center;
        font-size: 1.2rem;
        box-shadow: 0 4px 15px rgba(255, 60, 0, 0.3);
        transition: all 0.3s ease;
        z-index: 1000;
        animation: fadeIn 0.5s ease;
    }

    .scroll-to-top:hover {
        background: #e03500;
        transform: translateY(-3px);
        box-shadow: 0 6px 20px rgba(255, 60, 0, 0.4);
    }

    .scroll-to-top:active {
        transform: translateY(-1px);
    }

    @keyframes bounce {
        0%, 20%, 50%, 80%, 100% {
            transform: translateY(0);
        }
        40% {
            transform: translateY(-10px);
        }
        60% {
            transform: translateY(-5px);
        }
    }

    .scroll-to-top.bounce {
        animation: bounce 2s infinite;
    }

    /* Responsive adjustments */
    @media (max-width: 768px) {
        .scroll-to-top {
            bottom: 20px;
            right: 20px;
            width: 45px;
            height: 45px;
            font-size: 1.1rem;
        }
    }

    @media (max-width: 576px) {
        .scroll-to-top {
            bottom: 15px;
            right: 15px;
            width: 40px;
            height: 40px;
            font-size: 1rem;
        }
    }
        
        /* Parallax effect for hero section */
        .parallax {
            background-attachment: fixed;
        }
        
        /* Enhanced scroll behavior */
        html {
            scroll-behavior: smooth;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
            width: 10px;
        }
        
        ::-webkit-scrollbar-track {
            background: var(--secondary-white);
        }
        
        ::-webkit-scrollbar-thumb {
            background: var(--accent-color);
            border-radius: 5px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
            background: #e03500;
        }

         /* Header Animation Styles */
    header.shrink {
        padding: 0.5rem 0;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        background-color: rgba(18, 18, 18, 0.95);
        backdrop-filter: blur(10px);
    }

    header.shrink .logo {
        font-size: 1.5rem;
    }

    header.shrink .logo i {
        font-size: 1.7rem;
    }

    header.shrink .user-avatar,
    header.shrink .user-avatar-small {
        width: 35px;
        height: 35px;
    }

    header.shrink .search-bar input {
        padding: 0.4rem 0.8rem;
    }

    header.shrink .search-bar button {
        padding: 0.4rem 0.8rem;
    }

    /* Smooth transition for header elements */
    header,
    .logo,
    .logo i,
    .user-avatar,
    .user-avatar-small,
    .search-bar input,
    .search-bar button {
        transition: all 0.3s ease;
    }

    /* Enhanced mobile header animation */
    @media (max-width: 768px) {
        header.shrink {
            padding: 0.4rem 0;
        }

        header.shrink .logo {
            font-size: 1.3rem;
        }

        header.shrink .logo i {
            font-size: 1.5rem;
        }
    }
        /* Header Styles */
        header {
            background-color: var(--primary-black);
            color: var(--primary-white);
            padding: 1rem 0;
            position: sticky;
            top: 0;
            z-index: 1000;
            box-shadow: 0 2px 10px rgba(0, 0, 0, 0.2);
            transition: all 0.3s ease;
        }

        .header-container {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }

        .logo {
            font-size: 1.8rem;
            font-weight: 700;
            display: flex;
            align-items: center;
            transition: transform 0.3s ease;
        }

        .logo:hover {
            transform: scale(1.05);
        }

        .logo span {
            color: var(--accent-color);
        }

        .logo i {
            margin-right: 10px;
            font-size: 2rem;
        }

        nav ul {
            display: flex;
            list-style: none;
        }

        nav ul li {
            margin-left: 1.5rem;
        }

        nav ul li a {
            color: var(--primary-white);
            text-decoration: none;
            font-weight: 500;
            transition: color 0.3s;
            position: relative;
        }

        nav ul li a:hover {
            color: var(--accent-color);
        }

        nav ul li a::after {
            content: '';
            position: absolute;
            bottom: -5px;
            left: 0;
            width: 0;
            height: 2px;
            background-color: var(--accent-color);
            transition: width 0.3s;
        }

        nav ul li a:hover::after {
            width: 100%;
        }

        /* Logout Confirmation Modal */
        .logout-modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0,0,0,0.7);
            display: none;
            justify-content: center;
            align-items: center;
            z-index: 3000;
            opacity: 0;
            transition: opacity 0.3s ease;
        }

        .logout-modal.active {
            opacity: 1;
        }

        .logout-modal-content {
            background: white;
            border-radius: 12px;
            max-width: 400px;
            width: 90%;
            padding: 2rem;
            text-align: center;
            transform: scale(0.9);
            transition: transform 0.3s ease;
        }

        .logout-modal.active .logout-modal-content {
            transform: scale(1);
        }

        .logout-icon {
            font-size: 3rem;
            color: #ff3c00;
            margin-bottom: 1rem;
        }

        .logout-modal h3 {
            margin-bottom: 1rem;
            color: var(--primary-black);
        }

        .logout-modal p {
            margin-bottom: 2rem;
            color: #666;
        }

        .logout-actions {
            display: flex;
            gap: 1rem;
            justify-content: center;
        }

        .logout-cancel {
            background: #f0f0f0;
            color: var(--primary-black);
            border: none;
            padding: 0.8rem 2rem;
            border-radius: 4px;
            cursor: pointer;
            font-weight: 600;
            transition: background 0.3s;
        }

        .logout-cancel:hover {
            background: #e0e0e0;
        }

        .logout-confirm {
            background: #ff3c00;
            color: white;
            border: none;
            padding: 0.8rem 2rem;
            border-radius: 4px;
            cursor: pointer;
            font-weight: 600;
            transition: background 0.3s;
        }

        .logout-confirm:hover {
            background: #e03500;
        }

        /* User Icon Styles */
        .user-icon {
            position: relative;
            font-size: 1.5rem;
            color: var(--primary-white);
            cursor: pointer;
            margin-right: 1.5rem;
            transition: transform 0.3s ease;
        }

        .user-icon:hover {
            transform: scale(1.1);
        }

        .user-dropdown {
            position: absolute;
            top: 100%;
            right: 0;
            background: var(--primary-white);
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            padding: 1rem;
            min-width: 150px;
            display: none;
            z-index: 1001;
            animation: fadeIn 0.3s ease;
        }

        .user-dropdown.active {
            display: block;
        }

        .user-dropdown button {
            display: block;
            width: 100%;
            padding: 0.8rem 1rem;
            margin-bottom: 0.5rem;
            background: var(--primary-black);
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            transition: background-color 0.3s;
            font-weight: 500;
        }

        .user-dropdown button:hover {
            background: var(--accent-color);
        }

        .user-dropdown button:last-child {
            margin-bottom: 0;
        }

        /* User welcome message */
        .user-welcome {
            display: none;
            align-items: center;
            color: var(--primary-white);
            margin-right: 1.5rem;
        }

        .user-welcome span {
            margin-right: 0.5rem;
        }

        .logout-btn {
            background: none;
            border: 1px solid var(--primary-white);
            color: var(--primary-white);
            padding: 0.3rem 0.8rem;
            border-radius: 4px;
            cursor: pointer;
            transition: all 0.3s;
            font-size: 0.8rem;
        }

        .logout-btn:hover {
            background: var(--accent-color);
            border-color: var(--accent-color);
        }

        /* Mobile user menu */
        .mobile-user-menu {
            display: none;
            width: 100%;
            text-align: center;
            margin-top: 1rem;
            padding-top: 1rem;
            border-top: 1px solid rgba(255,255,255,0.1);
        }

        .mobile-user-menu.active {
            display: block;
        }

        .mobile-user-menu button {
            display: block;
            width: 100%;
            max-width: 200px;
            margin: 0.5rem auto;
            padding: 0.8rem 1rem;
            background: var(--accent-color);
            color: white;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            transition: background-color 0.3s;
            font-weight: 500;
        }

        .mobile-user-menu button:hover {
            background: #e03500;
        }

        /* Responsive design for user icon */
        @media (max-width: 576px) {
            .user-icon {
                display: none;
            }

            .user-welcome {
                display: none !important;
            }

            .mobile-user-menu {
                display: none;
            }

            .mobile-user-menu.active {
                display: block;
            }
        }

        .header-actions {
            display: flex;
            align-items: center;
        }

        .search-bar {
            display: flex;
            margin-right: 1.5rem;
            transition: all 0.3s ease;
        }

        .search-bar input {
            padding: 0.5rem 1rem;
            border: none;
            border-radius: 4px 0 0 4px;
            outline: none;
            width: 200px;
            transition: all 0.3s ease;
        }

        .search-bar:focus-within {
            transform: scale(1.05);
        }

        .search-bar:focus-within input {
            box-shadow: 0 0 0 2px var(--accent-color);
        }

        .search-bar button {
            background-color: var(--accent-color);
            color: white;
            border: none;
            padding: 0.5rem 1rem;
            border-radius: 0 4px 4px 0;
            cursor: pointer;
            transition: background-color 0.3s;
        }

        .search-bar button:hover {
            background-color: #e03500;
        }

        .cart-icon {
            position: relative;
            font-size: 1.5rem;
            color: var(--primary-white);
            cursor: pointer;
            transition: transform 0.3s ease;
        }

        .cart-icon:hover {
            transform: scale(1.1);
        }

        .cart-count {
            position: absolute;
            top: -8px;
            right: -8px;
            background-color: var(--accent-color);
            color: white;
            font-size: 0.7rem;
            width: 18px;
            height: 18px;
            border-radius: 50%;
            display: flex;
            justify-content: center;
            align-items: center;
            transition: all 0.3s ease;
        }

        .cart-count.pulse {
            animation: pulse 0.5s ease;
        }

        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.3); }
            100% { transform: scale(1); }
        }

        .mobile-menu {
            display: none;
            font-size: 1.5rem;
            cursor: pointer;
            transition: transform 0.3s ease;
        }

        .mobile-menu:hover {
            transform: scale(1.1);
        }

        /* Cart Panel */
        .cart-panel {
            position: fixed;
            top: 0;
            right: -400px;
            width: 380px;
            height: 100vh;
            background-color: var(--primary-white);
            box-shadow: -5px 0 15px rgba(0, 0, 0, 0.1);
            z-index: 1100;
            transition: right 0.4s ease;
            display: flex;
            flex-direction: column;
        }

        .cart-panel.active {
            right: 0;
        }

        .cart-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            padding: 1.5rem;
            border-bottom: 1px solid #eee;
            background-color: var(--primary-black);
            color: white;
        }

        .cart-header h3 {
            font-size: 1.5rem;
        }

        .close-cart {
            background: none;
            border: none;
            color: white;
            font-size: 1.5rem;
            cursor: pointer;
            transition: transform 0.3s ease;
        }

        .close-cart:hover {
            transform: rotate(90deg);
        }

        .cart-items {
            flex: 1;
            padding: 1rem;
            overflow-y: auto;
        }

        .cart-item {
            display: flex;
            align-items: center;
            padding: 1rem 0;
            border-bottom: 1px solid #eee;
            animation: fadeIn 0.3s ease;
        }

        @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .cart-item-image {
            width: 70px;
            height: 70px;
            background-color: var(--accent-black);
            border-radius: 8px;
            display: flex;
            justify-content: center;
            align-items: center;
            color: white;
            font-size: 1.5rem;
            margin-right: 1rem;
        }

        .cart-item-details {
            flex: 1;
        }

        .cart-item-details h4 {
            font-size: 1rem;
            margin-bottom: 0.3rem;
        }

        .cart-item-price {
            color: var(--accent-color);
            font-weight: 600;
        }

        .cart-item-quantity {
            display: flex;
            align-items: center;
            margin-top: 0.5rem;
        }

        .quantity-btn {
            width: 25px;
            height: 25px;
            background-color: #f0f0f0;
            border: none;
            border-radius: 4px;
            display: flex;
            justify-content: center;
            align-items: center;
            cursor: pointer;
            transition: background-color 0.3s;
        }

        .quantity-btn:hover {
            background-color: #e0e0e0;
        }

        .quantity-value {
            margin: 0 0.5rem;
            font-weight: 600;
        }

        .remove-item {
            background: none;
            border: none;
            color: #ff3c00;
            cursor: pointer;
            margin-left: 1rem;
            transition: transform 0.3s;
        }

        .remove-item:hover {
            transform: scale(1.2);
        }

        .cart-footer {
            padding: 1.5rem;
            border-top: 1px solid #eee;
        }

        .cart-total {
            display: flex;
            justify-content: space-between;
            font-size: 1.2rem;
            font-weight: 600;
            margin-bottom: 1rem;
        }

        .checkout-btn {
            width: 100%;
            padding: 1rem;
            background-color: var(--accent-color);
            color: white;
            border: none;
            border-radius: 4px;
            font-size: 1rem;
            font-weight: 600;
            cursor: pointer;
            transition: background-color 0.3s, transform 0.3s;
        }

        .checkout-btn:hover {
            background-color: #e03500;
            transform: translateY(-2px);
        }

        .empty-cart {
            text-align: center;
            padding: 2rem;
            color: #777;
        }

        .empty-cart i {
            font-size: 3rem;
            margin-bottom: 1rem;
            color: #ddd;
        }

        /* Hero Section */
        .hero {
            background: linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), 
                        url('https://images.unsplash.com/photo-1498049794561-7780e7231661?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80');
            background-size: cover;
            background-position: center;
            color: var(--primary-white);
            padding: 6rem 0;
            text-align: center;
            animation: fadeIn 1s ease;
        }

        .hero-content {
            max-width: 800px;
            margin: 0 auto;
        }

        .hero h1 {
            font-size: 3.5rem;
            margin-bottom: 1rem;
            text-transform: uppercase;
            letter-spacing: 2px;
            animation: slideUp 1s ease;
        }

        @keyframes slideUp {
            from { opacity: 0; transform: translateY(30px); }
            to { opacity: 1; transform: translateY(0); }
        }

        .hero p {
            font-size: 1.2rem;
            margin-bottom: 2rem;
            opacity: 0.9;
            animation: slideUp 1s ease 0.2s both;
        }
        /* CTA BUTTON*/
        .cta-button {
            display: inline-block;
            background: linear-gradient(135deg, var(--accent-color) 0%, #e03500 100%);
            color: white;
            padding: 0.8rem 2rem;
            border-radius: 8px;
            text-decoration: none;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1px;
            transition: all 0.4s cubic-bezier(0.23, 1, 0.32, 1);
            animation: slideUp 1s ease 0.4s both;
            position: relative;
            overflow: hidden;
            box-shadow: 0 4px 20px rgba(255, 60, 0, 0.25);
            border: none;
        }

        .cta-button:hover {
            transform: translateY(-3px);
            box-shadow: 0 8px 30px rgba(255, 60, 0, 0.4);
            background: linear-gradient(135deg, #e03500 0%, var(--accent-color) 100%);
            letter-spacing: 1.5px;
        }

        .cta-button::after {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255,255,255,0.1), transparent);
            transform: translateX(-100%);
            transition: transform 0.6s ease;
        }

        .cta-button:hover::after {
            transform: translateX(100%);
        }

        /* Featured Products */
        .featured-products {
            padding: 5rem 0;
            background-color: var(--primary-white);
        }

        .section-title {
            text-align: center;
            margin-bottom: 3rem;
            position: relative;
            animation: fadeIn 1s ease;
        }

        .section-title h2 {
            font-size: 2.5rem;
            text-transform: uppercase;
            letter-spacing: 1px;
            display: inline-block;
        }

        .section-title h2::after {
            content: '';
            display: block;
            width: 80px;
            height: 3px;
            background-color: var(--accent-color);
            margin: 10px auto;
            animation: expandWidth 1s ease 0.5s both;
        }

        @keyframes expandWidth {
            from { width: 0; }
            to { width: 80px; }
        }

        .products-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
            gap: 2rem;
        }

        .product-card {
            background-color: var(--secondary-white);
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
            transition: transform 0.3s, box-shadow 0.3s;
            animation: fadeIn 0.5s ease;
            opacity: 0;
            animation-fill-mode: forwards;
        }

        .product-card:nth-child(1) { animation-delay: 0.1s; }
        .product-card:nth-child(2) { animation-delay: 0.2s; }
        .product-card:nth-child(3) { animation-delay: 0.3s; }
        .product-card:nth-child(4) { animation-delay: 0.4s; }

        .product-card:hover {
            transform: translateY(-10px);
            box-shadow: 0 15px 30px rgba(0, 0, 0, 0.15);
        }

        .product-image {
            height: 200px;
            background-color: var(--accent-black);
            display: flex;
            justify-content: center;
            align-items: center;
            color: white;
            font-size: 3rem;
            transition: transform 0.5s ease;
        }

        .product-card:hover .product-image {
            transform: scale(1.05);
        }

        .product-info {
            padding: 1.5rem;
        }

        .product-info h3 {
            font-size: 1.2rem;
            margin-bottom: 0.5rem;
        }

        .product-price {
            font-size: 1.3rem;
            font-weight: 700;
            color: var(--accent-color);
            margin-bottom: 1rem;
        }

        .product-actions {
            display: flex;
            justify-content: space-between;
        }

        .add-to-cart {
            background-color: var(--primary-black);
            color: white;
            border: none;
            padding: 0.6rem 1.2rem;
            border-radius: 4px;
            cursor: pointer;
            transition: background-color 0.3s, transform 0.3s;
            flex-grow: 1;
            margin-right: 10px;
        }

        .add-to-cart:hover {
            background-color: var(--accent-color);
            transform: scale(1.05);
        }

        .wishlist {
            background-color: transparent;
            border: 1px solid var(--primary-black);
            color: var(--primary-black);
            width: 40px;
            height: 40px;
            border-radius: 4px;
            cursor: pointer;
            transition: all 0.3s;
        }

        .wishlist:hover {
            background-color: var(--primary-black);
            color: white;
            transform: scale(1.1);
        }

        /* Categories Section */
        .categories {
            padding: 5rem 0;
            background-color: var(--secondary-black);
            color: var(--primary-white);
        }

        .categories-grid {
            display: grid;
            grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
            gap: 2rem;
        }

        .category-card {
            background-color: var(--primary-black);
            border-radius: 8px;
            overflow: hidden;
            text-align: center;
            padding: 2rem 1rem;
            transition: transform 0.3s;
            animation: fadeIn 0.5s ease;
            opacity: 0;
            animation-fill-mode: forwards;
        }

        .category-card:nth-child(1) { animation-delay: 0.1s; }
        .category-card:nth-child(2) { animation-delay: 0.2s; }
        .category-card:nth-child(3) { animation-delay: 0.3s; }
        .category-card:nth-child(4) { animation-delay: 0.4s; }

        .category-card:hover {
            transform: scale(1.05);
        }

        .category-icon {
            font-size: 3rem;
            margin-bottom: 1rem;
            color: var(--accent-color);
            transition: transform 0.3s;
        }

        .category-card:hover .category-icon {
            transform: rotate(15deg) scale(1.2);
        }

        .category-card h3 {
            font-size: 1.5rem;
            margin-bottom: 1rem;
        }

        .category-card p {
            opacity: 0.8;
            margin-bottom: 1.5rem;
        }

        .category-link {
            color: var(--accent-color);
            text-decoration: none;
            font-weight: 600;
            display: inline-flex;
            align-items: center;
            transition: transform 0.3s;
        }

        .category-link i {
            margin-left: 5px;
            transition: transform 0.3s;
        }

        .category-link:hover {
            transform: translateX(5px);
        }

        .category-link:hover i {
            transform: translateX(5px);
        }

        /* Newsletter Section */
        .newsletter {
            padding: 5rem 0;
            background-color: var(--primary-white);
            text-align: center;
        }

        .newsletter-content {
            max-width: 600px;
            margin: 0 auto;
        }

        .newsletter p {
            margin-bottom: 2rem;
            font-size: 1.1rem;
        }

        .newsletter-form {
            display: flex;
            max-width: 500px;
            margin: 0 auto;
            transition: transform 0.3s;
        }

        .newsletter-form:focus-within {
            transform: scale(1.02);
        }

        .newsletter-form input {
            flex-grow: 1;
            padding: 0.8rem 1rem;
            border: 1px solid #ddd;
            border-radius: 4px 0 0 4px;
            outline: none;
            transition: border-color 0.3s;
        }

        .newsletter-form input:focus {
            border-color: var(--accent-color);
        }

        .newsletter-form button {
            background-color: var(--accent-color);
            color: white;
            border: none;
            padding: 0.8rem 1.5rem;
            border-radius: 0 4px 4px 0;
            cursor: pointer;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1px;
            transition: background-color 0.3s;
        }

        .newsletter-form button:hover {
            background-color: #e03500;
        }

        /* Footer */
        footer {
            background-color: var(--primary-black);
            color: var(--primary-white);
            padding: 4rem 0 2rem;
        }

        .footer-content {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 2rem;
            margin-bottom: 3rem;
        }

        .footer-column h3 {
            font-size: 1.3rem;
            margin-bottom: 1.5rem;
            position: relative;
            padding-bottom: 10px;
        }

        .footer-column h3::after {
            content: '';
            position: absolute;
            bottom: 0;
            left: 0;
            width: 40px;
            height: 2px;
            background-color: var(--accent-color);
        }

        .footer-column ul {
            list-style: none;
        }

        .footer-column ul li {
            margin-bottom: 0.8rem;
        }

        .footer-column ul li a {
            color: #ccc;
            text-decoration: none;
            transition: color 0.3s;
        }

        .footer-column ul li a:hover {
            color: var(--accent-color);
            padding-left: 5px;
        }

        .social-links {
            display: flex;
            gap: 1rem;
            margin-top: 1rem;
        }

        .social-links a {
            display: flex;
            justify-content: center;
            align-items: center;
            width: 40px;
            height: 40px;
            background-color: var(--accent-black);
            border-radius: 50%;
            color: white;
            text-decoration: none;
            transition: background-color 0.3s, transform 0.3s;
        }

        .social-links a:hover {
            background-color: var(--accent-color);
            transform: translateY(-5px);
        }

        .footer-bottom {
            text-align: center;
            padding-top: 2rem;
            border-top: 1px solid var(--accent-black);
            font-size: 0.9rem;
            color: #999;
        }

        /* Product Animation */
        @keyframes addToCartAnimation {
            0% {
                transform: scale(1);
            }
            50% {
                transform: scale(1.2);
            }
            100% {
                transform: scale(1);
            }
        }

        .add-to-cart-animation {
            animation: addToCartAnimation 0.5s ease;
        }


        /* User Menu Styles for Logged-in Users */
        .user-menu {
            display: flex;
            align-items: center;
            gap: 0.5rem;
            cursor: pointer;
            padding: 0.5rem;
            border-radius: 8px;
            transition: background-color 0.3s;
            position: relative;
        }

        .user-menu:hover {
            background-color: rgba(255, 255, 255, 0.1);
        }

        .user-avatar, .user-avatar-small {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            overflow: hidden;
            border: 2px solid var(--accent-color);
        }

        .user-avatar img, .user-avatar-small img {
            width: 100%;
            height: 100%;
            object-fit: cover;
        }

        .user-name {
            color: var(--primary-white);
            font-weight: 500;
        }

        .user-info {
            display: flex;
            align-items: center;
            gap: 1rem;
            padding: 1rem;
            border-bottom: 1px solid #eee;
        }

        .user-details {
            flex: 1;
        }

        .user-fullname {
            font-weight: 600;
            color: var(--primary-black);
        }

        .user-email {
            color: #666;
            font-size: 0.9rem;
        }

        .dropdown-divider {
            height: 1px;
            background: #eee;
            margin: 0.5rem 0;
        }

        .dropdown-item {
            display: flex;
            align-items: center;
            gap: 0.75rem;
            padding: 0.8rem 1rem;
            color: var(--primary-black);
            text-decoration: none;
            transition: background-color 0.3s;
            border: none;
            background: none;
            width: 100%;
            text-align: left;
            font-size: 0.9rem;
        }

        .dropdown-item:hover {
            background-color: #f5f5f5;
            color: var(--accent-color);
        }

        .dropdown-item.logout {
            color: #ff3c00;
        }

        .dropdown-item.logout:hover {
            background-color: #fff5f5;
        }

        .dropdown-item i {
            width: 16px;
            text-align: center;
        }

        /* User dropdown positioning for logged-in users */
        .user-menu .user-dropdown {
            position: absolute;
            top: 100%;
            right: 0;
            background: var(--primary-white);
            border-radius: 8px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
            min-width: 250px;
            display: none;
            z-index: 1001;
            animation: fadeIn 0.3s ease;
            margin-top: 0.5rem;
        }

        .user-menu .user-dropdown.active {
            display: block;
        }

        /* Chevron animation */
        .user-menu i.fa-chevron-down {
            transition: transform 0.3s ease;
            font-size: 0.8rem;
        }

        .user-menu:hover i.fa-chevron-down {
            transform: rotate(180deg);
        }

        /* Mobile responsive styles for user menu */
        @media (max-width: 768px) {
            .user-menu {
                padding: 0.3rem;
            }

            .user-name {
                display: none;
            }

            .user-menu .user-dropdown {
                right: -50%;
                min-width: 200px;
            }

            .user-avatar, .user-avatar-small {
                width: 35px;
                height: 35px;
            }
        }

        @media (max-width: 576px) {
            .user-menu .user-dropdown {
                right: -100%;
                min-width: 180px;
            }
        }
        /* Responsive Design */
        @media (max-width: 992px) {
            .hero h1 {
                font-size: 2.8rem;
            }
            
            .products-grid {
                grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
            }
            
            .cart-panel {
                width: 350px;
            }
        }

        @media (max-width: 768px) {
            .header-container {
                flex-wrap: wrap;
            }
            
            .logo {
                margin-bottom: 1rem;
            }
            
            nav {
                order: 3;
                width: 100%;
                margin-top: 1rem;
            }
            
            nav ul {
                justify-content: center;
            }
            
            .header-actions {
                margin-left: auto;
            }
            
            .hero h1 {
                font-size: 2.2rem;
            }
            
            .hero p {
                font-size: 1rem;
            }
            
            .search-bar input {
                width: 150px;
            }
            
            .cart-panel {
                width: 320px;
            }
        }

        @media (max-width: 576px) {
            .mobile-menu {
                display: block;
                margin-left: auto; /* Push menu button to the right */
            }
            
            nav {
                display: none;
                position: absolute;
                top: 100%;
                left: 0;
                width: 100%;
                background-color: var(--primary-black);
                padding: 1rem;
                box-shadow: 0 5px 15px rgba(0, 0, 0, 0.2);
                text-align: center;
            }
            
            nav.active {
                display: block;
            }
            
            nav ul {
                flex-direction: column;
                align-items: center;
                margin-bottom: 1rem;
            }
            
            nav ul li {
                margin: 0.5rem 0;
                width: 100%;
            }
            
            .header-actions {
                width: auto;
                justify-content: flex-end;
                margin-top: 0;
                gap: 1rem;
            }
            
            /* Hide search bar in header actions */
            .search-bar {
                display: none !important;
            }
            
            .cart-icon {
                display: block !important; /* Show cart icon in header */
            }
            
            .hero {
                padding: 4rem 0;
            }
            
            .hero h1 {
                font-size: 1.8rem;
            }
            
            .section-title h2 {
                font-size: 2rem;
            }
            
            .newsletter-form {
                flex-direction: column;
            }
            
            .newsletter-form input {
                border-radius: 4px;
                margin-bottom: 1rem;
            }
            
            .newsletter-form button {
                border-radius: 4px;
            }
            
            .cart-panel {
                width: 100%;
                right: -100%;
            }
            
            /* Mobile navigation with search and cart */
            .mobile-nav-elements {
                display: flex;
                flex-direction: column;
                width: 100%;
                margin-top: 1rem;
                align-items: center;
            }
            
            .mobile-search {
                display: flex;
                width: 100%;
                max-width: 300px;
                margin-bottom: 1rem;
                justify-content: center;
            }
            
            .mobile-search input {
                width: 70%;
                padding: 0.8rem 1rem;
                border: none;
                border-radius: 4px 0 0 4px;
                outline: none;
            }
            
            .mobile-search button {
                background-color: var(--accent-color);
                color: white;
                border: none;
                padding: 0.8rem 1rem;
                border-radius: 0 4px 4px 0;
                cursor: pointer;
            }
            
            .mobile-cart {
                display: none; /* Hide duplicate cart in mobile nav */
            }
        }

    </style>
</head>
<body>
    <!-- Header -->
    <header>
        <div class="container header-container" id="header">
            <div class="logo">
                <img src="img/logo/logo.png" width="60" alt="Logo of ElectraTech">
                Electra<span>Tech</span>
            </div>
            
            <nav id="main-nav">
                <ul>
                    <li><a href="#header">Home</a></li>
                    <li><a href="#products">Products</a></li>
                    <li><a href="#Categories">Categories</a></li>
                    <li><a href="#About">About</a></li>
                    <li><a href="#Contact">Contact</a></li>
                </ul>
            </nav>
            
            <div class="header-actions">
                <div class="search-bar">
                    <input type="text" placeholder="Search products...">
                    <button><i class="fas fa-search"></i></button>
                </div>
                
                <div class="cart-icon" id="cart-icon">
                    <i class="fas fa-shopping-cart"></i>
                    <span class="cart-count">0</span>
                </div>
                
                <div class="mobile-menu" id="mobile-menu">
                    <i class="fas fa-bars"></i>
                </div>
                
            </div>
            <?php if ($logged_in): ?>
                <!-- User Menu when logged in -->
                <div class="user-menu" id="user-menu">
                    <div class="user-avatar">
                        <img src="assets/avatars/<?php echo $user_avatar; ?>" alt="User Avatar" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMjAiIGZpbGw9IiNmZjNjMDAiLz4KPHN2ZyB4PSI4IiB5PSIxMCIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9IndoaXRlIj4KPHBhdGggZD0iTTEyIDEyYzIuMjEgMCA0LTEuNzkgNC00cy0xLjc5LTQtNC00LTQgMS43OS00IDQgMS43OSA0IDQgNHptMCAyYy0yLjY3IDAtOCAxLjM0LTggNHYyaDE2di0yYzAtMi42Ni01LjMzLTQtOC00eiIvPgo8L3N2Zz4KPC9zdmc+'">
                    </div>
                    <span class="user-name"><?php echo htmlspecialchars($user_name); ?></span>
                    <i class="fas fa-chevron-down"></i>
                        
                    <div class="user-dropdown" id="user-dropdown">
                        <div class="user-info">
                            <div class="user-avatar-small">
                                <img src="assets/avatars/<?php echo $user_avatar; ?>" alt="User Avatar" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMjAiIGZpbGw9IiNmZjNjMDAiLz4KPHN2ZyB4PSI4IiB5PSIxMCIgd2lkdGg9IjI0IiBoZWlnaHQ9IjI0IiB2aWV3Qm94PSIwIDAgMjQgMjQiIGZpbGw9IndoaXRlIj4KPHBhdGggZD0iTTEyIDEyYzIuMjEgMCA0LTEuNzkgNC00cy0xLjc5LTQtNC00LTQgMS43OS00IDQgMS43OSA0IDQgNHptMCAyYy0yLjY3IDAtOCAxLjM0LTggNHYyaDE2di0yYzAtMi42Ni01LjMzLTQtOC00eiIvPgo8L3N2Zz4KPC9zdmc+'">
                            </div>
                            <div class="user-details">
                                <div class="user-fullname"><?php echo htmlspecialchars($user_name); ?></div>
                                <div class="user-email"><?php echo htmlspecialchars($user_email); ?></div>
                            </div>
                        </div>
                        <div class="dropdown-divider"></div>
                        <a href="profile.php" class="dropdown-item">
                            <i class="fas fa-user-edit"></i>
                            Edit Profile
                        </a>
                        <a href="upload_avatar.php" class="dropdown-item">
                            <i class="fas fa-camera"></i>
                            Change Avatar
                        </a>
                        <a href="settings.php" class="dropdown-item">
                            <i class="fas fa-cog"></i>
                            Account Settings
                        </a>
                        <div class="dropdown-divider"></div>
                        <a href="#" class="dropdown-item logout" onclick="showLogoutConfirmation('<?php echo htmlspecialchars($user_name); ?>')">
                            <i class="fas fa-sign-out-alt"></i>
                            Logout
                        </a>
                    </div>
                </div>
            <?php else: ?>
                <div class="user-icon" id="user-icon">
                    <i class="fas fa-user"></i>
                    <div class="user-dropdown" id="user-dropdown">
                        <a href="./Authentification/views/login.php" class="dropdown-item">
                            <i class="fas fa-sign-in-alt"></i>
                            Login
                        </a>
                        <a href="./Authentification/views/signup.php" class="dropdown-item">
                            <i class="fas fa-user-plus"></i>
                            Sign Up
                        </a>
                    </div>
                </div>
            <?php endif; ?>
        </div>
    </header>

    
    <!-- Cart Panel -->
    <div class="cart-panel" id="cart-panel">
        <div class="cart-header">
            <h3>Your Cart</h3>
            <button class="close-cart" id="close-cart">
                <i class="fas fa-times"></i>
            </button>
        </div>
        <div class="cart-items" id="cart-items">
            <!-- Cart items will be dynamically added here -->
            <div class="empty-cart">
                <i class="fas fa-shopping-cart"></i>
                <p>Your cart is empty</p>
            </div>
        </div>
        <div class="cart-footer">
            <div class="cart-total">
                <span>Total:</span>
                <span id="cart-total">0.00 DH</span>
            </div>
            <button class="checkout-btn">Proceed to Checkout</button>
        </div>
    </div>

    <!-- Hero Section -->
    <section class="hero">
        <div class="container hero-content">
            <h1>Next Generation Electronics</h1>
            <p>Discover the latest in tech innovation with premium quality electronics at unbeatable prices.</p>
            <a href="#products" class="cta cta-button">Shop Now</a>
        </div>
    </section>

    <!-- Featured Products -->
    <section class="featured-products" id="products">
        <div class="container">
            <div class="section-title">
                <h2>Featured Products</h2>
            </div>
            
            <div class="products-grid">
                <!-- Product 1 -->
                <div class="product-card">
                    <div class="product-image">
                        <i><img src="img/Articles/Airpods/Airpods TWS TEMU 2025.png" width="400px" alt=""></i>
                    </div>
                    <div class="product-info">
                        <h3>Wireless Noise-Canceling Headphones</h3>
                        <p class="product-price">49.90 DH</p>
                        <div class="product-actions">
                            <button class="add-to-cart" data-id="1" data-name="Wireless Noise-Canceling Headphones" data-price="49.90">Add to Cart</button>
                            <button class="wishlist"><i class="far fa-heart"></i></button>
                        </div>
                    </div>
                </div>
                
                <!-- Product 2 -->
                <div class="product-card">
                    <div class="product-image">
                        <i class="fas fa-mobile-alt"></i>
                    </div>
                    <div class="product-info">
                        <h3>Smartphone Pro Max 256GB</h3>
                        <p class="product-price">1,199.99 DH</p>
                        <div class="product-actions">
                            <button class="add-to-cart" data-id="2" data-name="Smartphone Pro Max 256GB" data-price="1199.99">Add to Cart</button>
                            <button class="wishlist"><i class="far fa-heart"></i></button>
                        </div>
                    </div>
                </div>
                
                <!-- Product 3 -->
                <div class="product-card">
                    <div class="product-image">
                        <i class="fas fa-laptop"></i>
                    </div>
                    <div class="product-info">
                        <h3>Ultra-Thin Laptop 16"</h3>
                        <p class="product-price">1,499.99 DH</p>
                        <div class="product-actions">
                            <button class="add-to-cart" data-id="3" data-name="Ultra-Thin Laptop 16" data-price="1499.99">Add to Cart</button>
                            <button class="wishlist"><i class="far fa-heart"></i></button>
                        </div>
                    </div>
                </div>
                
                <!-- Product 4 -->
                <div class="product-card">
                    <div class="product-image">
                        <i class="fas fa-clock"></i>
                    </div>
                    <div class="product-info">
                        <h3>Smart Watch Series 5</h3>
                        <p class="product-price">349.99 DH</p>
                        <div class="product-actions">
                            <button class="add-to-cart" data-id="4" data-name="Smart Watch Series 5" data-price="349.99">Add to Cart</button>
                            <button class="wishlist"><i class="far fa-heart"></i></button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Categories Section -->
    <section class="categories" id="Categories">
        <div class="container">
            <div class="section-title">
                <h2>Shop by Category</h2>
            </div>
            
            <div class="categories-grid">
                <!-- Category 1 -->
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas fa-mobile-alt"></i>
                    </div>
                    <h3>Smartphones</h3>
                    <p>Latest models with cutting-edge features</p>
                    <a href="#" class="category-link">Explore <i class="fas fa-arrow-right"></i></a>
                </div>
                
                <!-- Category 2 -->
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas fa-laptop"></i>
                    </div>
                    <h3>Laptops</h3>
                    <p>Powerful machines for work and play</p>
                    <a href="#" class="category-link">Explore <i class="fas fa-arrow-right"></i></a>
                </div>
                
                <!-- Category 3 -->
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas fa-tv"></i>
                    </div>
                    <h3>TV & Home Theater</h3>
                    <p>Immersive entertainment experiences</p>
                    <a href="#" class="category-link">Explore <i class="fas fa-arrow-right"></i></a>
                </div>
                
                <!-- Category 4 -->
                <div class="category-card">
                    <div class="category-icon">
                        <i class="fas fa-headphones"></i>
                    </div>
                    <h3>Audio</h3>
                    <p>Premium sound for every occasion</p>
                    <a href="#" class="category-link">Explore <i class="fas fa-arrow-right"></i></a>
                </div>
            </div>
        </div>
    </section>

    <!-- Newsletter Section -->
    <section class="newsletter" id="About">
        <div class="container">
            <div class="newsletter-content">
                <div class="section-title">
                    <h2>Stay Updated</h2>
                </div>
                <p>Subscribe to our newsletter and be the first to know about new products and exclusive deals.</p>
                <form class="newsletter-form" id="newsletter-form">
                    <input type="email" name="email" placeholder="Enter your email address" required id="newsletter-email">
                    <button type="submit" id="subscribe-btn">Subscribe</button>
                </form>
                <div id="newsletter-message" style="display: none; margin-top: 10px;"></div>
            </div>
        </div>
    </section>
    <script>
        document.addEventListener('DOMContentLoaded', function() {
            const newsletterForm = document.getElementById('newsletter-form');
            const messageDiv = document.getElementById('newsletter-message');

            if (newsletterForm) {
                newsletterForm.addEventListener('submit', function(e) {
                    e.preventDefault();

                    const submitBtn = document.getElementById('subscribe-btn');
                    const originalText = submitBtn.textContent;
                    const email = document.getElementById('newsletter-email').value;

                    // Show loading state
                    submitBtn.textContent = 'Subscribing...';
                    submitBtn.disabled = true;
                    messageDiv.style.display = 'none';

                    // Create FormData object
                    const formData = new FormData();
                    formData.append('email', email);

                    // Send AJAX request
                    fetch('./PHPMailer/subscribe.php', {
                        method: 'POST',
                        body: formData
                    })
                    .then(response => response.json())
                    .then(data => {
                        // Reset button
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;

                        // Show message
                        messageDiv.textContent = data.message;
                        messageDiv.style.display = 'block';
                        messageDiv.style.color = data.success ? 'green' : 'red';

                        // Reset form if successful
                        if (data.success) {
                            newsletterForm.reset();

                            // Show success message on front page
                            showFrontPageSuccess(data.message);

                            // Hide message after 5 seconds
                            setTimeout(() => {
                                messageDiv.style.display = 'none';
                            }, 5000);
                        }
                    })
                    .catch(error => {
                        console.error('Error:', error);
                        submitBtn.textContent = originalText;
                        submitBtn.disabled = false;

                        messageDiv.textContent = 'An error occurred. Please try again.';
                        messageDiv.style.display = 'block';
                        messageDiv.style.color = 'red';
                    });
                });
            }

            function showFrontPageSuccess(message) {
                // Create success notification element
                const successNotification = document.createElement('div');
                successNotification.style.cssText = `
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    background: #d4edda;
                    color: #155724;
                    padding: 15px 20px;
                    border-radius: 5px;
                    border: 1px solid #c3e6cb;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.1);
                    z-index: 10000;
                    max-width: 300px;
                    font-family: Arial, sans-serif;
                    font-size: 14px;
                    animation: slideIn 0.3s ease-out;
                `;

                // Add custom animation
                const style = document.createElement('style');
                style.textContent = `
                    @keyframes slideIn {
                        from { transform: translateX(100%); opacity: 0; }
                        to { transform: translateX(0); opacity: 1; }
                    }
                `;
                document.head.appendChild(style);

                successNotification.innerHTML = `
                    <div style="display: flex; align-items: center; justify-content: space-between;">
                        <span style="flex: 1;">${message}</span>
                        <button onclick="this.parentElement.parentElement.remove()" 
                                style="background: none; border: none; font-size: 18px; cursor: pointer; margin-left: 10px; color: #155724;">
                            ×
                        </button>
                    </div>
                `;

                // Add to page
                document.body.appendChild(successNotification);

                // Auto remove after 5 seconds
                setTimeout(() => {
                    if (successNotification.parentElement) {
                        successNotification.remove();
                    }
                }, 5000);
            }
        });
    </script>

    <!-- Footer -->
    <footer>
        <div class="container" id="Contact">
            <div class="footer-content">
                <div class="footer-column">
                    <div class="logo">
                        Electra<span>Tech</span>
                    </div>
                    <p>Your premier destination for cutting-edge electronics and tech innovations.</p>
                    <div class="social-links">
                        <a href="#"><i class="fab fa-facebook-f"></i></a>
                        <a href="#"><i class="fab fa-twitter"></i></a>
                        <a href="#"><i class="fab fa-instagram"></i></a>
                        <a href="#"><i class="fab fa-youtube"></i></a>
                    </div>
                </div>
                
                <div class="footer-column">
                    <h3>Shop</h3>
                    <ul>
                        <li><a href="#">Smartphones</a></li>
                        <li><a href="#">Laptops</a></li>
                        <li><a href="#">TV & Home Theater</a></li>
                        <li><a href="#">Audio</a></li>
                        <li><a href="#">Wearables</a></li>
                    </ul>
                </div>
                
                <div class="footer-column">
                    <h3>Support</h3>
                    <ul>
                        <li><a href="#">Contact Us</a></li>
                        <li><a href="#">FAQs</a></li>
                        <li><a href="#">Shipping & Returns</a></li>
                        <li><a href="#">Warranty</a></li>
                        <li><a href="#">Track Order</a></li>
                    </ul>
                </div>
                
                <div class="footer-column" >
                    <h3>Contact</h3>
                    <ul>
                        <li><i class="fas fa-map-marker-alt"></i> Fès, Morocco</li>
                        <li><i class="fas fa-phone"></i> +212 706-200331</li>
                        <li><i class="fas fa-envelope"></i> info@electratech.com</li>
                    </ul>
                </div>
            </div>
            
            <div class="footer-bottom">
                <p>&copy; 2025 ElectraTech. All rights reserved.</p>
            </div>
        </div>
    </footer>



    <script src="./assets/script/script.js"></script>


    <button class="scroll-to-top" id="scrollToTop" title="Go to top">
        <i class="fas fa-chevron-up"></i>
    </button>
    
    <!-- Logout Confirmation Modal -->
    <div class="logout-modal" id="logout-modal">
        <div class="logout-modal-content">
            <div class="logout-icon">
                <i class="fas fa-sign-out-alt"></i>
            </div>
            <h3>Confirm Logout</h3>
            <p>Are you sure you want to logout from your account?</p>
            <div class="logout-actions">
                <button class="logout-cancel" id="logout-cancel">Cancel</button>
                <a href="./Authentification/proccess/logout_proccess.php" class="logout-confirm" id="logout-confirm">Logout</a>
            </div>
        </div>
    </div>
    <script>
        // Logout Confirmation Functionality
        const logoutModal = document.getElementById('logout-modal');
        let logoutUrl = './Authentification/proccess/logout_proccess.php';

        function showLogoutConfirmation(userName = '') {
            // Update modal message with username if available
            if (userName) {
                logoutModal.querySelector('p').textContent = `Are you sure you want to logout, ${userName}?`;
            } else {
                logoutModal.querySelector('p').textContent = 'Are you sure you want to logout from your account?';
            }

            logoutModal.style.display = 'flex';
            setTimeout(() => {
                logoutModal.classList.add('active');
            }, 10);
        }

        function hideLogoutConfirmation() {
            logoutModal.classList.remove('active');
            setTimeout(() => {
                logoutModal.style.display = 'none';
            }, 300);
        }

        // Event listeners for modal buttons
        document.getElementById('logout-cancel').addEventListener('click', hideLogoutConfirmation);

       document.getElementById('logout-confirm').addEventListener('click', function(e) {
            e.preventDefault();

            // Add loading state
            const confirmBtn = document.getElementById('logout-confirm');
            const originalText = confirmBtn.textContent;
            confirmBtn.textContent = 'Logging out...';
            confirmBtn.disabled = true;

            // This will remove all previous pages from browser history
            setTimeout(() => {
                window.location.replace(logoutUrl);
            }, 500);
        });

        // Close modal when clicking outside
        logoutModal.addEventListener('click', function(e) {
            if (e.target === logoutModal) {
                hideLogoutConfirmation();
            }
        });

        // Also handle logout links with click events
        document.addEventListener('DOMContentLoaded', function() {
            document.querySelectorAll('.logout').forEach(logoutLink => {
                logoutLink.addEventListener('click', function(e) {
                    e.preventDefault();
                    const userName = this.closest('.user-info') ? 
                        this.closest('.user-info').querySelector('.user-fullname')?.textContent : '';
                    showLogoutConfirmation(userName);
                });
            });
        });
    </script>


    <!-- Premium Welcome Message -->
        <?php if ($showWelcome): ?>
        <div class="welcome-overlay" id="welcome-overlay"></div>
        <div class="welcome-message" id="welcome-message">
            <i class="fas fa-star welcome-icon"></i>
            <div class="welcome-text">
                Welcome back
                <span class="welcome-name">
                    <?php echo htmlspecialchars($user_name); ?>
                </span>
            </div>
        </div>
        <?php endif; ?>
    <script>
        // Premium Welcome Message Animation
    document.addEventListener('DOMContentLoaded', function() {
        const welcomeMessage = document.getElementById('welcome-message');
        const welcomeOverlay = document.getElementById('welcome-overlay');
        
        if (welcomeMessage) {
            // Show welcome message after a small delay
            setTimeout(() => {
                // Create premium particle effects
                createPremiumParticles(welcomeMessage);
                createSparkles(welcomeMessage);
                
                // Remove message after 3 seconds with premium exit animation
                setTimeout(() => {
                    welcomeMessage.classList.add('boom-out');
                    welcomeOverlay.classList.add('fade-out');
                    
                    // Create final explosion effect
                    createFinalExplosion(welcomeMessage);
                    
                    // Remove from DOM after animation completes
                    setTimeout(() => {
                        if (welcomeMessage.parentNode) {
                            welcomeMessage.parentNode.removeChild(welcomeMessage);
                        }
                        if (welcomeOverlay.parentNode) {
                            welcomeOverlay.parentNode.removeChild(welcomeOverlay);
                        }
                    }, 800);
                }, 3000);
                
            }, 300); // Initial delay before showing
        }
    });
    
    function createPremiumParticles(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Create 30 premium particles
        for (let i = 0; i < 30; i++) {
            const particle = document.createElement('div');
            particle.className = 'welcome-particle';
            
            // Random direction and distance with more variation
            const angle = Math.random() * Math.PI * 2;
            const distance = 80 + Math.random() * 150;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            
            particle.style.setProperty('--tx', tx + 'px');
            particle.style.setProperty('--ty', ty + 'px');
            particle.style.left = centerX + 'px';
            particle.style.top = centerY + 'px';
            
            // Random size and animation delay
            const size = 4 + Math.random() * 6;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            particle.style.animation = `particleFly 1.2s ease-out ${Math.random() * 0.8}s forwards`;
            
            document.body.appendChild(particle);
            
            // Remove particle after animation
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 2000);
        }
    }
    
    function createSparkles(element) {
        const rect = element.getBoundingClientRect();
        
        // Create sparkles around the message
        for (let i = 0; i < 15; i++) {
            const sparkle = document.createElement('div');
            sparkle.className = 'welcome-sparkle';
            
            // Random position around the message
            const x = rect.left + Math.random() * rect.width;
            const y = rect.top + Math.random() * rect.height;
            
            sparkle.style.left = x + 'px';
            sparkle.style.top = y + 'px';
            sparkle.style.animation = `sparkleTwinkle ${1 + Math.random() * 2}s ease-in-out infinite`;
            sparkle.style.animationDelay = Math.random() * 2 + 's';
            
            document.body.appendChild(sparkle);
            
            // Remove sparkle after message disappears
            setTimeout(() => {
                if (sparkle.parentNode) {
                    sparkle.parentNode.removeChild(sparkle);
                }
            }, 4000);
        }
    }
    
    function createFinalExplosion(element) {
        const rect = element.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;
        
        // Create final explosion particles
        for (let i = 0; i < 50; i++) {
            const particle = document.createElement('div');
            particle.className = 'welcome-particle';
            
            // Explosion pattern
            const angle = Math.random() * Math.PI * 2;
            const distance = 100 + Math.random() * 200;
            const tx = Math.cos(angle) * distance;
            const ty = Math.sin(angle) * distance;
            
            particle.style.setProperty('--tx', tx + 'px');
            particle.style.setProperty('--ty', ty + 'px');
            particle.style.left = centerX + 'px';
            particle.style.top = centerY + 'px';
            
            // Random size and color
            const size = 3 + Math.random() * 8;
            particle.style.width = size + 'px';
            particle.style.height = size + 'px';
            
            // Random color for explosion
            const colors = ['#ff3c00', '#ff6b00', '#ff8c00', '#ffd700', '#ffffff'];
            const randomColor = colors[Math.floor(Math.random() * colors.length)];
            particle.style.background = `radial-gradient(circle, ${randomColor}, transparent)`;
            particle.style.boxShadow = `0 0 20px ${randomColor}`;
            
            particle.style.animation = `particleFly 0.8s ease-out ${Math.random() * 0.3}s forwards`;
            
            document.body.appendChild(particle);
            
            // Remove particle after animation
            setTimeout(() => {
                if (particle.parentNode) {
                    particle.parentNode.removeChild(particle);
                }
            }, 1000);
        }
    }
    </script>
    
    <script>
        // User Menu Functionality for Logged-in Users
        document.addEventListener('DOMContentLoaded', function() {
            const userMenu = document.getElementById('user-menu');
            const userDropdown = document.getElementById('user-dropdown');
            
            if (userMenu && userDropdown) {
                // Toggle user dropdown
                userMenu.addEventListener('click', function(e) {
                    e.stopPropagation();
                    userDropdown.classList.toggle('active');
                    
                    // Close cart panel if open
                    if (cartPanel.classList.contains('active')) {
                        cartPanel.classList.remove('active');
                    }
                });
                
                // Close dropdown when clicking outside
                document.addEventListener('click', function(e) {
                    if (!userMenu.contains(e.target) && !userDropdown.contains(e.target)) {
                        userDropdown.classList.remove('active');
                    }
                });
            }
        });
    </script>
    
    
    
    
</body>
</html>