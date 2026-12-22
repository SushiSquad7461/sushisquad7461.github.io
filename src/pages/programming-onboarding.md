---
layout: ../layouts/ProseLayout.astro
title: Programming onboarding
eyebrow: For members
description: Everything new programmers need to get up to speed with Kotlin, Git and WPILib.
---

## Kotlin resources

The programming subteam writes our robot code in Kotlin. [This paper](https://www.chiefdelphi.com/uploads/default/original/3X/4/9/49f9c846e580bdb9423fc3d0560573d162638b57.pdf) explains the benefits of the move from Java. If you're already proficient in Java, Python, or any similar language, the best place to get acquainted with Kotlin is the [Kotlin Koans](https://kotlinlang.org/docs/koans.html).

If you're a beginner, most Kotlin tutorials you'll find online are either designed for people who already know Java, or are aimed at Android development. The best resource for this situation is [Head First Kotlin](https://www.amazon.com/Head-First-Kotlin-Brain-Friendly-Guide/dp/1491996692). [Here](https://www.youtube.com/watch?v=F9UC9DY-vIU) is a pretty good YouTube tutorial that you can follow along with as well.

### Kotlin project

Before you start the rest of your programming training, you'll need to demonstrate proficiency in Kotlin. To make sure everyone is on the same page during programming discussions, write a program that meets the following requirements:

- Process strings from console input
- Create an abstract class called `Item`, and subclasses that extend it
- Hold an inventory of `Item` objects that the user can manipulate and view
- Use a Kotlin `when` statement (similar to a switch statement)
- Have an inline class definition (that you use somewhere)
- Use a for-each loop
- Appropriately use `val` and `var`
- Use a `filter` statement
- Follow the [Kotlin style guide](https://kotlinlang.org/docs/coding-conventions.html)

Although the official development environment is VS Code, you should use IntelliJ for most of your development.

## GitHub requirements

For collaboration, we use GitHub to share code. When you first start learning Git and GitHub, it's important to know the difference between them:

- **Git** is a free and open source version control system that allows you to work in teams and keep track of your code history.
- **GitHub** is a cloud service owned by Microsoft that lets you manage your Git repositories for free. There are other online services similar to GitHub, but GitHub is the most popular.

[Here](https://docs.google.com/presentation/d/1MNZY5AGBjoUL_nHSWLreXEC06QkSJMxzhAiljMVCe2g/edit?usp=sharing) is a slide deck that explains the basics of Git. After you understand general Git concepts, install GitHub Desktop and read some of the documentation [here](https://docs.github.com/en/desktop).

Then, to verify your Git knowledge:

1. Clone the Sushi Squad onboarding repository from [github.com/SushiSquad7461/Kotlin-onboarding](https://github.com/SushiSquad7461/Kotlin-onboarding)
2. Put your Kotlin project into the repo, and give it a cool name
3. Add, commit, and push your changes to a new branch
4. Make a pull request so a programming lead can look over your project and verify that it meets the requirements

## WPILib

WPILib is the library that lets you control the robot with Kotlin. Knowledge of WPILib features and how to use them is essential for the programming subteam. You can find the documentation [here](https://docs.wpilib.org/en/stable/).

## Lectures to watch

- [This short video](https://www.youtube.com/watch?v=pTuPhJ0DJB8) will help you understand PID control. WPILib can do PID for you, but understanding how it works will allow you to better tune your constants and debug issues.
- [This one](https://www.youtube.com/watch?v=wqJ4tY0u6IQ) explains trajectory tracking using WPILib.
- [This one](https://www.youtube.com/watch?v=wW_djLkD1B8) explains a robot project's general structure. All the info is in the WPILib docs, but this is another way to learn it.
