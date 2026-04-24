Private Backend

This repository does not contain the backend implementation.

The backend is currently private due to potential commercial use.
For an overview of the project structure, see the diagram below.

Project Structure

```
../chess_analyser/backend/
├── analyze_pgn.py
├── analyze_pgn.sh
├── analyze_pgn_api.py
├── app.py
├── board_svg.py
├── chess_lib/
│   ├── chess_lib.py
│   ├── client_tools.py
│   ├── __init__.py
│   └── __pycache__/
│       ├── chess_lib.cpython-311.pyc
│       └── __init__.cpython-311.pyc
├── chess_lib.log
├── examples/
│   ├── example_dataclass.py
│   ├── example_engine_app.py
│   ├── example_hashlib.py
│   └── pytest_uvicorn/
│       ├── fastapi2_test.py
│       ├── fastapi_example.py
│       └── fastapi_test.py
├── full_pgn_report.ipynb
├── post_analyze_pgn.py
├── pytest.ini
├── show_diagram.ipynb
├── test/
│   ├── backend_test.py
│   ├── config/
│   │   └── servers.yaml
│   ├── diagram.svg
│   └── test.pgn
├── UCI/
│   └── stockfish-windows-x86-64.exe
└── __pycache__/
    ├── analyze_pgn.cpython-311.pyc
    ├── analyze_pgn2.cpython-311.pyc
    └── app.cpython-311.pyc
```
