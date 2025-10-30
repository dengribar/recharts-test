### Steps to reproduce an issue with importing `isNotNil` helper from `es-toolkit`
1. Install Meteor framework ([docs](https://docs.meteor.com/about/install.html)):
```
curl https://install.meteor.com/ | sh
```
2. Go to the app folder:
```
cd recharts-test
```
3. Install npm dependencies:
```
meteor npm i
```
4. Start the app:
```
meteor
```
5. Open the app in a browser: http://localhost:3000/
6. Make sure the app crashes with `Uncaught TypeError: undefined is not a function` error in in the browser console
7. Stop the app with `Ctrl + C`
8. Install `recharts@3.2.1`:
```
meteor npm i recharts@3.2.1
```
9. Start the app again:
```
meteor
```
10. Open the app in the browser again: http://localhost:3000/
11. Make sure the app successfully renders `LineChart`
