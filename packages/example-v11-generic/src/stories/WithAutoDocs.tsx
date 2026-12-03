import React from "react";
import {stringify} from "@storybook-addon-deep-controls/common-internal";

// Storybook 11's server-side docgen reads the component's declared props.
type WithAutoDocsProps = {
  object: {
    booleanPropWithCustomDescription: boolean;
    requiredNumberProp: number;
  };
};

export default function WithAutoDocs(config: WithAutoDocsProps) {
  return (
    <div>
      <h1>Config received by Component:</h1>
      <pre
        id='actual-config-json'
        style={{
          whiteSpace: "pre-wrap",
          wordWrap: "normal",
        }}
      >
        {stringify(config)}
      </pre>
    </div>
  );
}
