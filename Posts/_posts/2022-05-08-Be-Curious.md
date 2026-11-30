---
layout: post
title: "Be Curious 2022: AprilTag control of a PincherX robot arm"
description: "Families at the University of Leeds' Be Curious day steered a PincherX robot arm with an AprilTag paddle and a webcam, through a sweet-powered pick-and-place task."
categories: []
tags: Public engagement family robotics
sitemap: true
date: 2022-05-08 01:00:00
redirect_from:
  - /BeCurious
image: /assets/img/Posts/2022-05-08-BeCurious.jpg
header-img: assets/img/Posts/2022-05-08-BeCurious.jpg
comments: true
---
{:refdef: style="text-align: center;"}
![Be Curious stall](/assets/img/Posts/2022-05-08-BeCurious.jpg){:style="max-width: 500px; width: 100%;"}
{:refdef}
As part of the University of Leeds' annual public engagement event [Be Curious](https://www.leeds.ac.uk/becurious), we formed a team of PGRs to bring a hands-on robotics experience to families in the Leeds area. The focus was on robot sensing and human robot collaboration - as part of this, we used a couple of Turtlebots as a demo of some SLAM techniques, and I took on the programming of a PincherX robot arm which was mounted on a table.

Using a cheap webcam and monitor, along with a custom printed paddle which has an Apriltag on either side, it was possible to direct the robot arm through a series of preprogrammed motions. The dual Apriltags allowed for open/closed control of the gripper, and through this hordes of children and parents managed to successfully control the arm through a (sweety driven!) pick and place task, purely using vision control.

See the video here of the control method here:
{% include youtube.html id="ghKIeF5u6CU" name="BeCurious22: PincherX robot arm control with Apriltags" date="2022-05-11T02:03:02-07:00" title="Be Curious 2022" %}
{:.lead}
PincherX Apriltag control demo
{:.figcaption style="text-align: center;"}

The control is a little clunky (I put it down to only giving myself a day!) but did the trick. Send me a message if you're interested in seeing the code.



