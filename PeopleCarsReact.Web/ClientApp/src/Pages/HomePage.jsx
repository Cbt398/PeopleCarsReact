import React from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import withRouter from '../withRouter';
import PersonRow from '../components/PersonRow';

class HomePage extends React.Component {
    state = {
        people: [],
        searchText: '',
        searchPeople: [],
        isLoading: false
    }

    componentDidMount = () => {
        this.refreshPeople();
    }

    refreshPeople = async () => {
        this.setState({ isLoading: true });
        let { data } = await axios.get('/api/people/getall');
        this.setState({ people: data, isLoading: false });
    }

    onTextChange = e => {
        this.setState({ searchText: e.target.value });
        this.setState({
            searchPeople: this.state.people.filter(p =>
                p.firstName.toLowerCase().includes(e.target.value.toLowerCase()) ||
                p.lastName.toLowerCase().includes(e.target.value.toLowerCase())
            )
        });
    }

    onClearClick = () => {
        this.setState({ searchText: '', searchPeople: [] });
    }

    render() {
        const { people, searchText, searchPeople, isLoading } = this.state;

        return (
            <div className="container mt-3">

               
                <div className="input-group mb-3">
                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search People"
                        value={searchText}
                        onChange={this.onTextChange}
                    />
                    <button className="btn btn-dark" onClick={this.onClearClick}>
                        Clear
                    </button>
                </div>

                
                <div className="col-md-12" style={{ marginBottom: 20 }}>
                    <Link to="/addPerson" style={{ textDecoration: "none" }}>
                        <button className="btn btn-success btn-lg w-100">Add Person</button>
                    </Link>
                </div>

                {isLoading && <h3>Loading...</h3>}
                {!isLoading &&
                    <table className="table table-striped table-bordered">
                        <thead>
                            <tr>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>Age</th>
                                <th>Car Count</th>
                                <th>Add Car</th>
                                <th>Delete Cars</th>
                            </tr>
                        </thead>
                        <tbody>
                            {(searchText ? searchPeople : people).map(p => (
                                <PersonRow key={p.id} person={p} />
                            ))}
                        </tbody>
                    </table>
                }
            </div>
        );
    }
}

export default withRouter(HomePage);