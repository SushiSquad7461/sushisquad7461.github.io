---
layout: ../layouts/ProseLayout.astro
title: Learn robot programming
description: A free introduction to Java, Git and WPILib for anyone who wants to program FRC robots, plus a look at how our own robot code works.
---

Whether you've never written a line of code or you're getting ready for your first FIRST Robotics Competition season, this guide walks you through the same path our programmers take: learning Java, using Git to work with others, and writing robot code with WPILib. Everything here is free.

## Get set up

1. Install the [WPILib tools](https://docs.wpilib.org/en/stable/docs/zero-to-robot/step-2/wpilib-setup.html). The installer gives you WPILib VS Code, an editor set up for robot code, along with Java and everything needed to build robot programs. You don't need a robot to start.
2. Install [Git](https://git-scm.com/downloads) and make a free [GitHub](https://github.com/) account.
3. Install [AdvantageScope](https://docs.advantagescope.org/), a tool for viewing robot logs and data.

## Learn Java

FRC robots can be programmed in Java, C++ or Python. We use Java, the most common choice in FRC.

- **New to programming?** Start with [Codecademy's Learn Java](https://www.codecademy.com/learn/learn-java) course, which teaches the basics step by step in your browser.
- **Already know another language?** The [Dev.java tutorials](https://dev.java/learn/) and the [Oracle Java tutorials](https://docs.oracle.com/javase/tutorial/java/index.html) will get you up to speed on Java's syntax and features.

### Practice project

Once you know the basics, try building a small inventory program on your own. It covers most of the Java you'll use in robot code. Your program should:

- Read and process input from the console
- Have an abstract class called `Item`, and subclasses that extend it
- Hold an inventory of `Item` objects that the user can add to, remove from and view
- Use a `switch` statement
- Use a for-each loop
- Use `final` where a value should never change
- Use a stream with `filter`
- Follow the [Google Java style guide](https://google.github.io/styleguide/javaguide.html)

## Git and GitHub

Programmers use Git and GitHub to work on code together. It's important to know the difference between them:

- **Git** is a free and open source version control system that keeps track of your code's history and lets many people work on the same code.
- **GitHub** is a website that hosts Git repositories, so a whole team can share them, review changes and run automatic builds.

[This slide deck](https://docs.google.com/presentation/d/1MNZY5AGBjoUL_nHSWLreXEC06QkSJMxzhAiljMVCe2g/edit?usp=sharing) explains the basics of Git. GitHub's free [Introduction to GitHub](https://github.com/skills/introduction-to-github) course lets you practice branches, commits and pull requests hands-on, and the [Pro Git book](https://git-scm.com/book/en/v2) covers everything in depth.

To practice, put your Java project in a new GitHub repository. Then make a change on a new branch, commit it, push it, and open a pull request to merge it back. That's the same workflow FRC teams use every day.

## WPILib

WPILib is the library that FRC teams use to control their robots. Start with [Zero to Robot](https://docs.wpilib.org/en/stable/docs/zero-to-robot/introduction.html), then read the WPILib article on [creating a robot program](https://docs.wpilib.org/en/stable/docs/software/vscode-overview/creating-robot-program.html).

Most teams, including ours, organize their code with [command-based programming](https://docs.wpilib.org/en/stable/docs/software/commandbased/index.html), so that section is worth reading closely. You can test your code without a robot using [WPILib's robot simulation](https://docs.wpilib.org/en/stable/docs/software/wpilib-tools/robot-simulation/introduction.html).

## How our robot code works

Our robot code is open source. Here's how the code for Shiro Saba, our 2026 robot, fits together. You can read all of it in our [2026 robot code repository](https://github.com/SushiSquad7461/2026-dango).

- **Command-based structure.** `RobotContainer` creates the subsystems and binds controller buttons to commands. Each subsystem (swerve, intake, hopper, shooter) owns its motors and sensors, and its public actions return `Command`s.
- **State machine.** `StateMachine` maps robot states like `IDLE`, `INTAKE_DOWN` and `SHOOT_ONLY` to what each subsystem should be doing, so the driver chooses a state instead of controlling every mechanism by hand.
- **Motors.** The robot uses CTRE Kraken X60 motors controlled through [Phoenix 6](https://v6.docs.ctr-electronics.com/en/stable/), with MotionMagic for smooth position control. Constants like gear ratios and PID gains live in one `Constants` file.
- **Swerve drive.** The drivetrain uses SDS MK4i swerve modules with a Pigeon 2 gyro.
- **Vision.** Two [Limelight](https://docs.limelightvision.io/) cameras use MegaTag2 to see AprilTags on the field and correct where the robot thinks it is.
- **Autonomous.** Auto paths are drawn in [PathPlanner](https://pathplanner.dev/home.html) and saved in `src/main/deploy/pathplanner`. `AutoCommands` registers named commands so paths can trigger actions like shooting.
- **Shooting.** `AutoShot` measures the distance to the hub and looks up the right flywheel speed and hood angle in a table of tested shots.
- **Logging.** [AdvantageKit](https://docs.advantagekit.org/) records everything the robot does, so we can replay matches in AdvantageScope and figure out what went wrong.
- **Automatic builds.** Every push and pull request is built by GitHub Actions, so we know right away if a change breaks the code.

To explore it yourself, clone the repository and open it in WPILib VS Code.

## Other software we've built

- [SushiScout26](https://github.com/SushiSquad7461/SushiScout26) is our scouting app for FRC and FTC events, built with Flutter so it runs on any device.
- [Sushi Sans](https://github.com/SushiSquad7461/sushi-sans) is the heading font we designed for our team, and the one used on this website.
- This website is built with [Astro](https://astro.build/), and its code is in [sushisquad7461.github.io](https://github.com/SushiSquad7461/sushisquad7461.github.io).

## Lectures to watch

- [This short video](https://www.youtube.com/watch?v=pTuPhJ0DJB8) will help you understand PID control. WPILib and Phoenix 6 can do PID for you, but understanding how it works will help you tune your constants and debug issues.
- [This one](https://www.youtube.com/watch?v=wqJ4tY0u6IQ) explains trajectory tracking using WPILib.
- [This one](https://www.youtube.com/watch?v=wW_djLkD1B8) explains a robot project's general structure. All the info is in the WPILib docs, but this is another way to learn it.
