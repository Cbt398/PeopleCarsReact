
import React from 'react';
import axios from 'axios';
import withRouter from '../withRouter';
import CarRow from '../components/CarRow';

class DeleteCarsPage extends React.Component {
    state = {
        cars: [],
        searchText: '',
        searchCars: [],
        isLoading: false
    }

    componentDidMount = async () => {
        const { id } = this.props.params;
        this.setState({ isLoading: true });
        const { data } = await axios.get(`/api/cars/getbyperson?personId=${id}`);
        this.setState({ cars: data, isLoading: false });
    }

    onTextChange = e => {
        this.setState({ searchText: e.target.value });
        this.setState({
            searchCars: this.state.cars.filter(c =>
                c.make.toLowerCase().includes(e.target.value.toLowerCase()) ||
                c.model.toLowerCase().includes(e.target.value.toLowerCase()) ||
                c.year.toString().includes(e.target.value)
            )
        });
    }

    onClearClick = () => {
        this.setState({ searchText: '', searchCars: [] });
    }

    onNoClick = () => {
        this.props.navigate('/');
    }

    onConfirmDelete = async () => {
        await axios.post('/api/cars/deleteallbyperson', { personId: this.props.params.id });
        this.props.navigate('/');
    }

    render() {
        const { cars, searchText, searchCars, isLoading } = this.state;

        return (
            <div className="container-fluid mt-3">

                {isLoading && <h3>Loading...</h3>}

                {!isLoading && (
                    <div>
                        <div className="input-group mb-3">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Search Cars"
                                value={searchText}
                                onChange={this.onTextChange}
                            />
                            <button className="btn btn-dark" onClick={this.onClearClick}>
                                Clear
                            </button>
                        </div>

                        
                        <table className="table table-striped table-bordered">
                            <thead>
                                <tr>
                                    <th>Make</th>
                                    <th>Model</th>
                                    <th>Year</th>
                                </tr>
                            </thead>
                            <tbody>
                                {(searchText ? searchCars : cars).map(c => (
                                    <CarRow key={c.id} car={c} />
                                ))}
                            </tbody>
                        </table>

                        <p>Are you sure you want to delete all of these cars?</p>
                        <div className="row">
                            <div className="col">
                                <button className="btn btn-primary w-100" onClick={this.onNoClick}>
                                    No
                                </button>
                            </div>
                            <div className="col">
                                <button className="btn btn-danger w-100" onClick={this.onConfirmDelete}>
                                    Yes
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        );
    }
}

export default withRouter(DeleteCarsPage);