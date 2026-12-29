/* eslint-disable @typescript-eslint/no-unused-vars -- each interface below repeats
   React's type parameter <T> so that it merges with React's own declaration;
   the parameter is required for the merge and is not used in the additions. */
/* WebMCP's declarative form attributes (Chrome origin trial). They turn an
   ordinary <form> into a tool an in-browser AI agent can discover and fill
   in, without any script. React passes them through to the DOM untouched;
   this file only teaches TypeScript that they exist.

     toolname              on <form>: the tool's name
     tooldescription       on <form>: what the tool does, for the agent
     toolautosubmit        on <form>: let the agent submit without the
                           visitor pressing the button. Not used on this
                           site: a person confirms every request.
     toolparamdescription  on a field: what to put in it, where the label
                           alone would not tell an agent */
import "react";

declare module "react" {
  interface FormHTMLAttributes<T> {
    toolname?: string;
    tooldescription?: string;
    toolautosubmit?: boolean;
  }
  interface InputHTMLAttributes<T> {
    toolparamdescription?: string;
  }
  interface SelectHTMLAttributes<T> {
    toolparamdescription?: string;
  }
  interface TextareaHTMLAttributes<T> {
    toolparamdescription?: string;
  }
}
