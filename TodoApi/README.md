# To Do List - Trial Project

## Steps to Run
- For the frontend cd into `TodoApi/client` and run `npm run dev`.
- For the backend cd into `TodoApi/` and run `dotnet run --launch-profile https`.

The app should be available at `http://localhost:5173`. API documentaiton page should be available at `https://localhost:7097/swagger`.

## Resources used during development
- https://learn.microsoft.com/en-us/aspnet/core/tutorials/first-web-api?view=aspnetcore-10.0&tabs=visual-studio-code#create-a-web-api-project
- https://medium.com/@itzik.yis/introduction-to-building-a-full-stack-application-with-net-and-react-with-vite-8a84f9c2b099
- https://mui.com/material-ui/
- VS code built-in AI

## Functionality
There is a UI that allows a user to add new tasks to a to do list. The user can toggle a task between open and completed. The user can also delete an existing task that is in either an open or completed state. The database that holds the task data is an in-memory database, so all data will be deleted once the server is stopped. Every server start creates a new database with no entries. I made the assumption that only 1 user would use this to do list, so there is no way to differentiate to do tasks by user.

## Known Issues
- The first entry when the server and frontend are just started for some reason does not get added and a second attempt to add an entry must be made. With more time I'd investigate the reason for this. There are no console or server errors, so there would need to be some further investigation to understand the root cause.

## Future Extensions
Given more time I would introduce the following extensions:
- Add a persistent database that keeps to do items beyond the time that a server hosting the application is alive. This would allow users to come back to their list at a later time even if the app isn't live the entire time.
- Add support for multiple users. This would include adding user data to items and introducing a new user table so I could store data about diffent users (such as a login/password). This would also require an authentication flow in the frontend that would create a session for users when they provide a login username and password.