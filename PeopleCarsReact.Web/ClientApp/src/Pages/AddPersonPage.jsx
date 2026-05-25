import React, { Component } from "react";
import axios from "axios";
import withRouter from '../withRouter';

class AddPersonPage extends React.Component {
    state = {
        person: {
            firstName: '',
            lastName: '',
            age: ''
        }
    }

    onTextChange = e => {
        const copy = { ...this.state.person };
        copy[e.target.name] = e.target.value;
        this.setState({ person: copy });
    }

    onSubmitClick = async () => {
        await axios.post('/api/people/add', this.state.person);
        this.props.navigate('/');

    }

    render() {
        const { firstName, lastName, age } = this.state.person;
        return (
            <div className="row">
                <div className="col-md-6 offset-md-3 card bg-light p-4" style={{ marginTop: 200 }}>
                    <h4>Add a New Person</h4>
                    <br />
                    <input type="text" onChange={this.onTextChange} value={firstName}
                        name='firstName' className="form-control" placeholder="First Name" />
                    <br />
                    <input type="text" onChange={this.onTextChange} value={lastName}
                        name='lastName' className="form-control" placeholder="Last Name" />
                    <br />
                    <input type="text" onChange={this.onTextChange} value={age}
                        name='age' className="form-control" placeholder="Age" />
                    <br />
                    <button onClick={this.onSubmitClick} className="btn btn-primary btn-block w-100">Submit</button>
                </div>
            </div>
        )
    }
}

export default withRouter(AddPersonPage);