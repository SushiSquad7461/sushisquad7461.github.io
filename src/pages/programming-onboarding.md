---
layout: ../layouts/ProseLayout.astro
title: Programming onboarding
description: Everything new programmers need to get up to speed with Java, Git, WPILib and how our robot code is built.
---

## Get set up

1. Install the [WPILib tools](https://docs.wpilib.org/en/stable/docs/zero-to-robot/step-2/wpilib-setup.html). The installer gives you WPILib VS Code, the editor we use for robot code, along with Java and everything needed to build and deploy.
2. Install [Git](https://git-scm.com/downloads) and make a [GitHub](https://github.com/) account, then ask a programming lead to add you to the [SushiSquad7461](https://github.com/SushiSquad7461) organization. Some of the repositories linked below are private, so they'll only open once you've joined.
3. Install [AdvantageScope](https://docs.advantagescope.org/), which we use to view robot logs and data.

## Java

We write our robot code in Java. If you already know Java, skip ahead to the project below. If you know another language like Python, the [Oracle Java tutorials](https://docs.oracle.com/javase/tutorial/java/index.html) will get you up to speed on the syntax. If you're new to programming, work through [Codecademy's Learn Java](https://www.codecademy.com/learn/learn-java) course first.

### Java project

Before you start working on robot code, show that you're comfortable with Java by writing a small program that:

- Reads and processes input from the console
- Has an abstract class called `Item`, and subclasses that extend it
- Holds an inventory of `Item` objects that the user can add to, remove from and view
- Uses a `switch` statement
- Uses a for-each loop
- Uses `final` where a value should never change
- Uses a stream with `filter`
- Follows the [Google Java style guide](https://google.github.io/styleguide/javaguide.html)

Put it in a repository on your own GitHub account and send the link to a programming lead to review.

## Git and GitHub

We use Git and GitHub to work on code together. It's important to know the difference between them:

- **Git** is a free and open source version control system that keeps track of your code's history and lets many people work on the same code.
- **GitHub** is a website that hosts Git repositories, so the whole team can share them, review changes and run automatic builds.

[This slide deck](https://docs.google.com/presentation/d/1MNZY5AGBjoUL_nHSWLreXEC06QkSJMxzhAiljMVCe2g/edit?usp=sharing) explains the basics of Git. Once you understand them, finish the training in our [git-training](https://github.com/SushiSquad7461/git-training) repository:

1. Clone the repository
2. Make a new branch, and add your name to the list in `README.md`
3. Commit your change and push your branch
4. Open a pull request so a programming lead can review and merge it

## WPILib

WPILib is the library that lets our code control the robot. Read the [WPILib documentation](https://docs.wpilib.org/en/stable/), especially the section on [command-based programming](https://docs.wpilib.org/en/stable/docs/software/commandbased/index.html), which is how all of our robot code is organized.

For a first hands-on look at a robot program, read through `Main.java` and `Robot.java` in our [timed-robot-training](https://github.com/SushiSquad7461/timed-robot-training) repository, along with the WPILib article on [creating a robot program](https://docs.wpilib.org/en/stable/docs/software/vscode-overview/creating-robot-program.html).

## How our robot code works

Each season gets its own repository, named after the year and the robot, like [2026-dango](https://github.com/SushiSquad7461/2026-dango). Here's how it fits together:

- **Command-based structure.** `RobotContainer` creates the subsystems and binds controller buttons to commands. Each subsystem (swerve, intake, hopper, shooter) owns its motors and sensors, and its public actions return `Command`s.
- **State machine.** `StateMachine` maps robot states like `IDLE`, `INTAKE_DOWN` and `SHOOT_ONLY` to what each subsystem should be doing, so the driver chooses a state instead of controlling every mechanism by hand.
- **Motors.** Our drivetrain and mechanisms use CTRE Kraken X60 motors controlled through [Phoenix 6](https://v6.docs.ctr-electronics.com/en/stable/), with MotionMagic for smooth position control. Constants like gear ratios and PID gains live in one `Constants` file.
- **Swerve drive.** We drive SDS MK4i swerve modules with a Pigeon 2 gyro.
- **Vision.** Two [Limelight](https://docs.limelightvision.io/) cameras use MegaTag2 to see AprilTags on the field and correct where the robot thinks it is.
- **Autonomous.** Auto paths are drawn in [PathPlanner](https://pathplanner.dev/home.html) and saved in `src/main/deploy/pathplanner`. `AutoCommands` registers named commands so paths can trigger actions like shooting.
- **Shooting.** `AutoShot` measures the distance to the hub and looks up the right flywheel speed and hood angle in a table of tested shots.
- **Logging.** [AdvantageKit](https://docs.advantagekit.org/) records everything the robot does, so we can replay matches in AdvantageScope and figure out what went wrong.
- **Automatic builds.** Every push and pull request is built by GitHub Actions, so you'll know right away if a change breaks the code.

Going forward, we're moving to AdvantageKit's IO layer pattern, which you can see in [2027-test](https://github.com/SushiSquad7461/2027-test). Each piece of hardware sits behind an interface such as `ModuleIO`, with one version for the real robot (`ModuleIOTalonFX`) and one for simulation (`ModuleIOSim`). That lets us run and test the same code in a physics simulation without a robot.

To try any of this yourself, clone the repository, open it in WPILib VS Code, and run **WPILib: Simulate Robot Code** from the command palette.

## Other team software

- [SushiScout26](https://github.com/SushiSquad7461/SushiScout26) is our scouting app for FRC and FTC events, built with Flutter so it runs on any device.
- This website is built with [Astro](https://astro.build/) and lives in [sushisquad7461.github.io](https://github.com/SushiSquad7461/sushisquad7461.github.io).

## Lectures to watch

- [This short video](https://www.youtube.com/watch?v=pTuPhJ0DJB8) will help you understand PID control. WPILib and Phoenix 6 can do PID for you, but understanding how it works will help you tune your constants and debug issues.
- [This one](https://www.youtube.com/watch?v=wqJ4tY0u6IQ) explains trajectory tracking using WPILib.
- [This one](https://www.youtube.com/watch?v=wW_djLkD1B8) explains a robot project's general structure. All the info is in the WPILib docs, but this is another way to learn it.
