# Orange Notification Killer

This program is used for removing the Orange Notification used in MC Command Centers mod for the "The Sims 4" game.
The Orange Notification is a pop up notification to alert the user of the mod that an ingame exception has occured.
The developers of MC Command Center have developed a great mod encompsing many parts of the game bringing users more control over their sims 4 game.

It is my beleive that errors/issues should be notified to the user, however if a user wishes to play their game in ignorance of such errors then that person should be allowed to do so.
Modders make mod's to bring enjoyment to other people, an expansion to a game that the player is adding to increase their enjoyment and experience.
I've personally requested the developers to add a configuration option for this feature, I was however told that players NEED to know when an issue happens and should WANT to fix it asap.

I disagree on this, How many games do you play and when an issue happens do they slap a giant orange box in your face telling you to go fix your game.
If a player is experiencing an issue and wants to resolve the issue, they can activate such a feature or check logs to help them identify whats wrong.

However if a player wishes to live in ignorance of these issues and instead wishes to stay immersed in their game, that to should be allowed.

Some people might say: Dont use the mod, or make your own version of the mod without the orange notification.
I say to this that, MC Command Center is a fantastic mod. The mod does alot of things and I have absolutly no wish to take that awey from the developers of MC Command Center.
I will continue to support the developers of this mod for everything they have done so far, however I wish to enjoy my game without this specific feature.

## Installation

Download the latest release executable (Orange Notification Killer v#.#.#.exe), which can be found here: https://github.com/dirtyredz/Orange_Notification_Killer/releases

Double click and run the executable to install the application to your computer.
(Warning) At this time im not willing to spend excess $$ on code signing the contents of the exectuable.
This means that your antivirus might warn or stop the program from installing.
This is why all the code for this program is public on github which can be reviewed here: https://github.com/dirtyredz/Orange_Notification_Killer

After Installation you will need to select the directory which holds your installed Python 3.7.0 (Use this version exactly even a minor difference in version can cause issues.)
You will then need to select mc_command_center.ts4script file which is one of many files included in MC Command Cneters zip file you download from thier website.
(NOTE:  this program will only work on MC Command Center that was released after the Nov-2018 Sims patch version: November 16, 2018 – PC 1.47.49.1020)

After selecting both the directory and ts4script file, select "Apply" to begin.
this will unpack the contents of the ts4script, Decompile the code, Render the Orange Notification inert, Recompile, repack and replace with the old version of mc_command_center.ts4script

This program will not keep a copy of the original mc_command_center.

### Credits:

#### TS4 Python decompiler front-end
- decompiler.py
Scumbumbo @ Mod The Sims
https://modthesims.info/showthread.php?t=620210

#### Decompiler for Python3.7.
- unpyc3.py
Andrew @ Sims 4 Studio
http://sims4studio.com/thread/15283/python-decompiler-unpyc37

#### electron-react-boilerplate
For use of their configs and architecture.
https://github.com/electron-react-boilerplate/electron-react-boilerplate
