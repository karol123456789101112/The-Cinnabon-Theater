import {useAdminViewModel} from "../viewmodel/useAdminViewModel";
import {Link} from "react-router-dom";
import AppHeader from "./components/AppHeader";
import React from "react";
import UserList from "./components/UserList";
import AddMovieScreeningForm from "./components/AddMovieScreeningForm";
import MovieScreeningList from "./components/MovieScreeningList";
import AddMovieForm from "./components/AddMovieForm";
import MovieList from "./components/MovieList";
import TicketList from "./components/TicketList";

export default function AdminPanelPage() {

    const vm = useAdminViewModel();

    return(
        <div>
            <AppHeader />
            <UserList
                users={vm.allUsers}
                onDeleteUser={vm.handleDeleteUser}
                onToggleRole={vm.handleToggleRole}
            />
            <AddMovieScreeningForm
                form={vm.addMovieScreeningForm}
                movies={vm.allMovies}
                screeningRooms={vm.allScreeningRooms}
                onChange={vm.updateAddMovieScreeningField}
                onSubmit={vm.submitAddMovieScreeningForm}
            />
            <MovieScreeningList
                screenings={vm.allMovieScreenings}
                movies={vm.allMovies}
                screeningRooms={vm.allScreeningRooms}

                editingMovieScreeningId={vm.editingMovieScreeningId}
                editMovieScreeningForm={vm.editMovieScreeningForm}

                onDelete={vm.handleDeleteMovieScreening}
                onStartEditing={vm.startEditingMovieScreening}
                onCancelEditing={vm.cancelEditingMovieScreening}
                onSubmit={vm.submitMovieScreeningForm}

                onUpdateField={vm.updateEditMovieScreeningField}
            />
            <AddMovieForm
                form={vm.addMovieForm}
                genres={vm.allGenres}
                onChange={vm.updateAddMovieField}
                onSubmit={vm.submitMovieForm}
            />
            <MovieList
                movies={vm.allMovies}
                genres={vm.allGenres}

                editingMovieId={vm.editingMovieId}
                editMovieForm={vm.editMovieForm}

                onDelete={vm.handleDeleteMovie}
                onStartEditing={vm.startEditing}
                onCancelEditing={vm.cancelEditing}
                onSubmit={vm.submitMovieForm}

                onUpdateField={vm.updateEditMovieField}
            />
            <TicketList
                tickets={vm.allTickets}
                onCancel={vm.handleCancelTicket}
            />
        </div>
    );
}