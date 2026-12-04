import '@ucd-lib/cork-theme/elements/cork-range-slider';

// Starting markup for the cork-range-slider demo: publication years and their counts, from a JSON script tag
export default `
<cork-range-slider label="Publication year" style="max-width: 400px;">
  <script type="application/json">
    {
      "data": [
        { "stat": 2010, "value": 42 },
        { "stat": 2011, "value": 52 },
        { "stat": 2012, "value": 32 },
        { "stat": 2013, "value": 62 },
        { "stat": 2014, "value": 22 },
        { "stat": 2015, "value": 24 },
        { "stat": 2016, "value": 27 },
        { "stat": 2017, "value": 75 },
        { "stat": 2018, "value": 72 },
        { "stat": 2019, "value": 88 },
        { "stat": 2020, "value": 11 },
        { "stat": 2021, "value": 77 },
        { "stat": 2022, "value": 45 },
        { "stat": 2023, "value": 60 }
      ]
    }
  </script>
</cork-range-slider>
`;
