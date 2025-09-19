import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

export default function DemoTable() {
  const data = [
    { name: "India", rank: 1, population: "1.4B" },
    { name: "USA", rank: 2, population: "331M" },
    { name: "China", rank: 3, population: "1.41B" },
  ];

  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Country</TableHead>
          <TableHead>Rank</TableHead>
          <TableHead>Population</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {data.map((row, i) => (
          <TableRow key={i}>
            <TableCell>{row.name}</TableCell>
            <TableCell>{row.rank}</TableCell>
            <TableCell>{row.population}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

