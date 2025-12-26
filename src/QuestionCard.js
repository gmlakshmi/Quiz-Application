import React from "react";
import { Card, CardContent, Typography, RadioGroup, FormControlLabel, Radio } from "@mui/material";

const QuestionCard = ({ question, selected, onSelect }) => (
  <Card sx={{ margin: 2 }}>
    <CardContent>
      <Typography variant="h6">{question.text}</Typography>
      <RadioGroup value={selected} onChange={onSelect}>
        {question.options.map(opt => (
          <FormControlLabel key={opt} value={opt} control={<Radio />} label={opt} />
        ))}
      </RadioGroup>
    </CardContent>
  </Card>
);

export default QuestionCard;
