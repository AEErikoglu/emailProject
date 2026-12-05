# EmailProject

EmailProject is an Angular application with server-side rendering and a companion .NET email-generation API.

## Technology

- Angular 20
- Angular Material
- Angular SSR
- Express server entry point
- .NET API backend
- TypeScript and RxJS

## Requirements

- Node.js and npm
- .NET SDK compatible with the backend project
- The backend project available at `../backend/EmailGeneratorApi`

## Setup

Install frontend dependencies:

```bash
npm install
```

## Development

Start the frontend and backend together:

```bash
npm run dev
```

Or run them separately:

```bash
npm run start:frontend
npm run start:backend
```

The backend command uses `dotnet watch` and the HTTPS launch profile configured in the .NET project.

## Build and test

```bash
npm run build
npm test
```

To run the generated SSR server after a production build:

```bash
npm run serve:ssr:emailProject
```

## Status

The project is under development. Backend endpoints and email-generation workflows may evolve.

## Security

Keep SMTP credentials, API keys, connection strings and local environment files out of source control.

## License

No license has been specified yet.
