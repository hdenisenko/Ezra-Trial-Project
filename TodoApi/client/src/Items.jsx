import { FormControl, Button, Checkbox, FormControlLabel } from '@mui/material';

export const Items = ({itemList, handleCompleteChange, handleDelete}) => {
    return (
        itemList.map(item => (
            <div key={item.id}>
                <FormControl>
                    <FormControlLabel 
                        control={<Checkbox checked={item.isComplete} onChange={(event) => handleCompleteChange(event, item.id)} />}
                        label={item.name}
                        key={item.id}
                    />
                </FormControl>
                <Button
                    variant="contained"
                    color="error"
                    onClick={() => handleDelete(item.id)}
                >
                    Delete
                </Button>
            </div>
        ))
    );
};
