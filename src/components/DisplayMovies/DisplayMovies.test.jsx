import { render, waitFor, screen } from "@testing-library/react";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import DisplayMovies from "./DisplayMovies";
import { setupServer } from "msw/node";
import { http, HttpResponse } from "msw";

// const server = setupServer(
//   http.get("http://www.omdbapi.com/", (req, res, ctx) => {
//     // return HttpResponse.json([]);
//     return res(
//       ctx.status(200),
//       ctx.json({ Response: "False", Error: "för många obj" })
//     );
//   })
// );
// beforeAll(() => {
//   server.listen();
// });

// afterAll(() => {
//   server.close();
// });

describe("DisplayMovies", () => {
  it("should render the - text för många obj eller matchar ej sökkriteriet, if the reponse gives to many movies", async () => {
    render(
      <DisplayMovies error="för många obj eller matchar ej sökkriteriet" />
    );

    await waitFor(() => {
      expect(
        screen.getByText("för många obj eller matchar ej sökkriteriet")
      ).toBeInTheDocument();
    });
  });

  it("should render the movies sending as props", async () => {
    const mockMovies = [
      {
        Title: "xXx",
        Year: "2002",
      },
    ];
    render(<DisplayMovies movies={mockMovies} />);

    expect(screen.getByText("xXx")).toBeInTheDocument();
    expect(screen.getByText("2002")).toBeInTheDocument();
  });
});
