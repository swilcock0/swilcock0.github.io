---
layout: post
title: Light painting
description: >
  Long-exposure light painting from Rhino/CAD to a Fanuc CR10iA/L collaborative robot arm using Python and OpenCV.
categories: []
tags: Python robotics
sitemap: true
date: 2024-10-08 01:00:00
# redirect_from:
#   - /BeCurious
image: /assets/img/Posts/2024-10-08-Light-painting-1.png
header-img: assets/img/Posts/2024-10-08-Light-painting-1.png
comments: true
---
{:refdef: style="text-align: center;"}
![Light painting front](/assets/img/Posts/2024-10-08-Light-painting-1.png){:style="max-width: 500px; width: 100%;"}
{:refdef}
For a recent conference, I wanted to quickly demonstrate some robot control from CAD to robot although we've not yet integrated an end-effector. So we came upon the idea of light painting!

{:refdef: style="text-align: center;"}
![Light painting end effector](/assets/img/Posts/2024-10-08-Light-painting-eef.jpg){:style="max-width: 500px; width: 100%;"}
{:refdef}
Here's the quick and dirty LED holder I printed to bolt onto the arm, with a bulky rectangular section that holds a 2xAA battery pack.

{% include youtube.html id="pSzDl-VMxvs" name="Light painting" date="2024-10-09T06:18:55-07:00" title="Light painting with a robot arm" loop=true %}
And here's a video of the end result!

The Python script used to generate these images and videos can be found <a href="/Files/MakeLongExposure.py">here</a>. It's based on <a href="https://pyimagesearch.com/2017/08/14/long-exposure-with-opencv-and-python/">this article</a>.



