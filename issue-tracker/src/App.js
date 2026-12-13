import React from "react";
import "./App.css";

class App extends React.Component {
  constructor() {
    super();
    this.state = {
      issues: [],
      loading: true
    };
  }

  // Load data asynchronously
  async componentDidMount() {
    const response = await fetch("API_URL");
    const data = await response.json();

    this.setState({
      issues: data,
      loading: false
    });
  }

  render() {
    return (
      <div>
        <h1>Issue Tracker</h1>
        <h2>Issue Details</h2>

        {this.state.loading ? (
          <p>Loading issues...</p>
        ) : (
          <table border="1">
            <tbody>
              <tr>
                <th>ID</th>
                <th>Issue</th>
                <th>Status</th>
              </tr>

              {this.state.issues.map(function(issue) {
                return (
                  <tr key={issue.id}>
                    <td>{issue.id}</td>
                    <td>{issue.issue}</td>
                    <td>{issue.status}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </div>
    );
  }
}

export default App;