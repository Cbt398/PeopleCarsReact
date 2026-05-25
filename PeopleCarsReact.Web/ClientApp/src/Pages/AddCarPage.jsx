import React from 'react';
import axios from 'axios';
import withRouter from '../withRouter';

class AddCarPage extends React.Component {
    state = {
        car: {
            make: '',
            model: '',
            year: ''
        },
        person: {
            id: '',
            firstName: '',
            lastName: '',
        }
    }

    componentDidMount = async () => {
        const { data } = await axios.get(`/api/people/get?id=${this.props.params.id}`);
        this.setState({ person: data });
    }

    onTextChange = e => {
        const copy = { ...this.state.car };
        copy[e.target.name] = e.target.value;
        this.setState({ car: copy });
    }

    onSubmitClick = async () => {
        const car = { ...this.state.car, personId: this.state.person.id };
        await axios.post('/api/cars/add', car);
        this.props.navigate('/');

       
    }

    render() {
        const { make, model, year } = this.state.car;
        const { firstName, lastName } = this.state.person;

        return (
            <div className="row">
                <div className="col-md-6 offset-md-3 card bg-light p-4" style={{ marginTop: 200 }}>
                    <h4>Add a car for {firstName} {lastName}</h4>
                    <br />
                    <input type="text" onChange={this.onTextChange} value={make}
                        name='make' className="form-control" placeholder="Make" />
                    <br />
                    <input type="text" onChange={this.onTextChange} value={model}
                        name='model' className="form-control" placeholder="Model" />
                    <br />
                    <input type="text" onChange={this.onTextChange} value={year}
                        name='year' className="form-control" placeholder="Year" />
                    <br />
                    <button onClick={this.onSubmitClick} className="btn btn-primary btn-block w-100">Submit</button>
                </div>
            </div>
        )
    }
}

export default withRouter(AddCarPage);