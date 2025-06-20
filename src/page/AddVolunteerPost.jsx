import React from 'react';
import Container from '../ui/Container';
import AddVmForm from '../components/AddVmForm';

const AddVolunteerPost = () => {
    return (
        <section className='py-20'>
            <Container>
                <div className='w-11/12 mx-auto'>
                    <AddVmForm></AddVmForm>
                </div>
            </Container>
        </section>
    );
};

export default AddVolunteerPost;