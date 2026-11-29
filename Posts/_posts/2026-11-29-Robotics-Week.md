---
layout: post
title: "European Robotics Week: a robot that builds from a random pile"
description: >
  A live demo at Politecnico di Milano's open labs for European Robotics Week 2026: a collaborative arm that designs and builds a timber tower from whatever struts visitors throw in front of it.
categories: []
tags: Robotics ROS2 Construction Outreach
sitemap: true
date: 2026-11-29 12:00:00
image: /assets/img/Posts/2026-11-29-Robotics-Week.jpg
comments: true
---
<div style="text-align: center;">
<img src="/assets/img/Posts/2026-11-29-Robotics-Week.jpg" alt="Render of a collaborative robot arm picking timber struts from a scattered pile next to a twisting timber tower, with an inset of a real depth scan of three struts coloured by height" style="margin: 0 auto; display: block;">
<p class="image-caption">The setup: an arm, a messy floor of struts and a tower that spirals as it grows (inset: a real depth scan, coloured by height)</p>
</div>

On Saturday Politecnico di Milano opened its robotics labs to the public for [European Robotics Week](https://www.polimi.it/en/the-politecnico/events/event-details/robotics-2026). Visitors toured AIRLab, NearLab and MERLIN in the Leonardo Robotics Labs, and in MERLIN I ran a live demo of something I have been building for the last while: a robot that builds from a random pile.

## The demo

The robot is the same **FANUC CRX-10iA/L** collaborative arm from my [light painting](/posts/2024-10-08-Light-painting/) and [robot teams](/posts/2026-09-14-Heterogeneous-robot-teams/) posts, this time with a gripper and a wrist camera. Its job is to build a twisting tower out of timber struts. Each layer is a pair of struts, turned a little on the layer below, so the tower spirals as it goes up.

The catch is that nobody tells it where the struts are. Visitors lay them out on the floor however they like, and the robot has to work it out from there.

<div style="text-align: center;">
<video controls autoplay loop muted playsinline preload="metadata" poster="/assets/img/Posts/2026-11-29-Robotics-Week-poster.jpg" style="margin: 0 auto; display: block; max-width: 100%;">
  <source src="/assets/img/Posts/robotic-assembly-random-pile.mp4" type="video/mp4">
  Your browser does not support the video tag.
</video>
{% include video-jsonld.html src="/assets/img/Posts/robotic-assembly-random-pile.mp4" poster="/assets/img/Posts/2026-11-29-Robotics-Week-poster.jpg" name="Robotic assembly from a random pile of timber struts" duration="PT40S" %}
<p class="image-caption">Room camera, planning view and wrist camera, at 32× speed</p>
</div>

## How it works

- **See.** The arm looks down at the floor, and a learned image segmentation model picks out each strut. Combined with a depth camera, that gives where every strut lies, which way it points and how long it is.
- **Untangle.** Real piles are messy: struts touch, cross and lie on top of each other. A planner decides what to do about each one: pick a strut that is free, push or pull one clear of its neighbours, or set aside a strut the tower can't use.
- **Design as it goes.** The tower isn't a fixed plan. Each layer is designed live from whatever lengths are actually available on the floor.
- **Ask for help.** When the floor runs out, it asks for more.

## Why bother

This is part of our work at the [AS_Lab](https://archstructlab.com/research/advanced-manufacturing) on advanced manufacturing and circular construction. Components recovered from existing buildings don't arrive neatly sorted on a pallet: they come mixed, irregular and in no particular order. Most robotic fabrication assumes a perfectly prepared stock. A robot that can work from whatever is in front of it is one small step towards reusing those materials at scale.

Thanks to everyone who came along, and to the MERLIN lab for hosting. There's also a [write-up on the AS_Lab site](https://archstructlab.com/news/Robotics-Week).
