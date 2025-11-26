import { describe, expect, it, vi } from "vitest";
import SearchMovie from "./SearchMovie";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

describe("SearchMovie", () => {
  it("should render a button with the text Sök film", () => {
    //arrange
    render(<SearchMovie />);
    console.log("render search");
    screen.debug();
    const button = screen.getByRole("button", { name: "Sök film" });

    //act

    //assert
    expect(button).toBeInTheDocument();
  });
  it("should render an inputfield", () => {
    //arrange
    render(<SearchMovie />);
    const input = screen.getByTestId("search");

    //act

    //assert
    expect(input).toBeInTheDocument();
  });
  it("reset setError to empty string and update value in input", async () => {
    const setMovies = vi.fn();
    const setError = vi.fn();
    render(<SearchMovie setError={setError} setMovies={setMovies} />);
    const input = screen.getByTestId("search");

    await userEvent.type(input, "batman");

    expect(setError).toHaveBeenCalledWith("");
    expect(input.value).toBe("batman");
  });

  it("calls setMovies when click handleClick function", async () => {
    const setMovies = vi.fn();
    const setError = vi.fn();
    global.fetch = vi.fn(() => {
      return Promise.resolve({
        json: () =>
          Promise.resolve({
            Response: "True",
            Search: [{ Title: "batman", Year: 2002 }],
          }),
      });
    });
    render(<SearchMovie setMovies={setMovies} setError={setError} />);
    const input = screen.getByTestId("search");
    await userEvent.type(input, "batman");

    const button = screen.getByText("Sök film");
    await userEvent.click(button);
    await waitFor(() => {
      expect(setMovies).toHaveBeenCalledWith([{ Title: "batman", Year: 2002 }]);
    });
  });
});
